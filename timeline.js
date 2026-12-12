/* ZimzRadar v0.2 — observed radar timeline; no forecast yet. */
window.installRadarTimeline = function installRadarTimeline(map, basemap, L) {
  'use strict';
  const STEP = 300000, COUNT = 25, STALE = 20 * 60000;
  const BASE = 'https://mesonet.agron.iastate.edu/';
  const LIVE = BASE + 'cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png';
  const META = BASE + 'data/gis/images/4326/USCOMP/n0q_0.json';
  const ui = Object.fromEntries(['status','frame-time','frame-position','timeline','play','previous','next','latest'].map(id => [id, document.getElementById(id)]));
  let frames = [], anchor = null, verified = false, shown = null, active = null, pending = null;
  let index = COUNT - 1, playing = false, timer = null, scrubTimer = null, refreshing = false;
  let mapError = false, notice = '', lastCheck = 0;
  const format = time => new Date(time).toLocaleString(undefined, {month:'short', day:'numeric', hour:'numeric', minute:'2-digit', timeZoneName:'short'});
  const stamp = time => new Date(time).toISOString().replace(/[-:T]/g,'').slice(0,12);
  const tileURL = frame => frame.live ? LIVE : BASE + 'c/tile.py/1.0.0/ridge::USCOMP-N0Q-' + stamp(frame.time) + '/{z}/{x}/{y}.png';
  const describe = f => !f ? 'No radar frame yet' : f.live ? 'Latest radar · time unverified' : (f.confirmed ? 'Observed · ' : 'Archive request · ') + format(f.time);
  function report() {
    ui['frame-time'].textContent = describe(shown);
    const parts = [];
    if (!navigator.onLine) parts.push('Offline — radar may be outdated.');
    // Loading is already represented by the displayed frame label and controls.
    if (notice && !notice.startsWith('Loading ')) parts.push(notice);
    if (mapError) parts.push('Some map tiles failed.');
    if (anchor !== null && verified && Date.now() - anchor > STALE) parts.push('Latest reported mosaic is stale (' + Math.round((Date.now()-anchor)/60000) + ' min old).');
    if (!verified) parts.push('Latest mosaic timestamp unavailable.');
    // Historical requests remain explicitly labeled Archive request in the frame heading;
    // the information panel explains the verification limitation.
    ui.status.textContent = parts.join(' ');
    // Preserve a visible loading indicator without expanding the footer each frame.
    ui['frame-time'].setAttribute('aria-busy', String(!!pending));
  }
  function controls() {
    const ready = frames.length > 0;
    ui.timeline.disabled = !ready;
    ui.timeline.value = index;
    ui.timeline.setAttribute('aria-valuetext', ready ? describe(frames[index]) : 'Loading timeline');
    ui['frame-position'].textContent = ready ? (index+1) + ' / ' + COUNT : 'Preparing history…';
    ui.play.disabled = !ready;
    ui.previous.disabled = !ready || index === 0;
    ui.next.disabled = !ready || index === COUNT-1;
    ui.latest.disabled = !ready;
    ui.play.textContent = playing ? 'Pause' : 'Play';
    ui.play.setAttribute('aria-pressed', String(playing));
  }
  function stop() {
    playing = false;
    clearTimeout(timer); timer = null;
    controls();
  }
  function cancelPending() {
    if (!pending) return;
    const p = pending; pending = null;
    clearTimeout(p.timeout);
    map.removeLayer(p.layer);
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || document.hidden) return;
    timer = setTimeout(() => select((index+1)%COUNT), index === COUNT-1 ? 1400 : 400);
  }
  // Keep the displayed frame visible until its replacement has loaded. Never
  // label an old image with the newly requested time; failed frames stop playback.
  function render(frame) {
    cancelPending();
    if (shown && active && tileURL(shown) === tileURL(frame) && shown === frame) {
      notice = ''; report(); schedule(); return;
    }
    const layer = L.tileLayer(tileURL(frame), {
      opacity:0, maxNativeZoom:10, maxZoom:15, noWrap:true,
      bounds:[[20,-130],[55,-60]], updateWhenIdle:true, keepBuffer:1,
      attribution:'<a href="https://mesonet.agron.iastate.edu/">IEM</a> / NOAA NEXRAD'
    });
    const p = {layer, errors:0, timeout:null};
    pending = p;
    notice = 'Loading ' + describe(frame) + '…'; report();
    const fail = () => {
      if (pending !== p) return;
      cancelPending(); stop();
      notice = 'Requested radar frame unavailable. ' + (shown ? 'Previous frame remains visible. ' : '') + 'Do not infer clear skies.';
      report();
    };
    layer.on('tileerror', () => {p.errors++;});
    layer.once('load', () => {
      if (pending !== p) return;
      if (p.errors) {fail(); return;}
      clearTimeout(p.timeout); pending = null;
      if (active) map.removeLayer(active);
      active = layer; shown = frame;
      layer.setOpacity(.75);
      notice = ''; report(); schedule();
      // Detect later tile failures when the user pans or zooms.
      layer.on('tileerror', () => {
        if (active === layer) {notice = 'Some radar tiles failed. Do not infer clear skies.'; report();}
      });
    });
    p.timeout = setTimeout(fail, 12000);
    layer.addTo(map);
  }
  function select(i) {
    clearTimeout(timer);
    index = Math.max(0, Math.min(COUNT-1, i));
    controls();
    render(frames[index]);
  }
  // UTC metadata may be encoded as an ISO string with or without an offset.
  function parseValid(value) {
    if (typeof value !== 'string') return NaN;
    let s = value.trim().replace(' ','T');
    if (!/(Z|[+-]\d{2}:?\d{2})$/i.test(s)) s += 'Z';
    const t = Date.parse(s);
    return Number.isFinite(t) && t % STEP === 0 && t <= Date.now()+120000 ? t : NaN;
  }
  function makeFrames(t, known) {
    return Array.from({length:COUNT}, (_,i) => ({
      time:t-(COUNT-1-i)*STEP,
      // Only the latest timestamp is confirmed by metadata; individual
      // historical frames are requested at the documented five-minute cadence.
      confirmed:known && i===COUNT-1,
      live:!known && i===COUNT-1
    }));
  }
  async function refresh(force=false) {
    if (refreshing || document.hidden || !navigator.onLine || (!force && Date.now()-lastCheck<60000)) return;
    refreshing = true; lastCheck = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    let t = NaN;
    try {
      const response = await fetch(META,{signal:controller.signal});
      if (!response.ok) throw new Error('Metadata unavailable');
      const data = await response.json();
      t = parseValid(data.valid ?? data.meta?.valid);
    } catch (error) {
      console.warn('Radar timestamp unavailable:', error.message);
    } finally {
      clearTimeout(timeout); refreshing = false;
    }
    // Never silently shift the slider while the user is inspecting history.
    if (playing || index !== COUNT-1) return;
    if (Number.isFinite(t) && (anchor === null || !verified || t >= anchor)) {
      if (verified && t === anchor && shown && shown.confirmed) {report(); return;}
      anchor = t; verified = true;
    } else if (!verified) {
      // A conservative nominal archive time, not a claimed observation time.
      anchor = Math.floor((Date.now()-10*60000)/STEP)*STEP;
    } else {
      notice = 'Could not confirm a newer mosaic; retaining last known timeline.';
      report(); return;
    }
    frames = makeFrames(anchor, verified);
    select(COUNT-1);
  }
  // Start with the already working live layer and a conservative history
  // fallback, then replace with a fixed-time layer when metadata succeeds.
  anchor = Math.floor((Date.now()-10*60000)/STEP)*STEP;
  frames = makeFrames(anchor,false);
  select(COUNT-1);
  refresh(true);
  ui.play.addEventListener('click', () => {
    clearTimeout(scrubTimer);
    if (playing) {stop(); return;}
    playing = true; controls();
    select(index===COUNT-1 ? 0 : index);
  });
  ui.timeline.addEventListener('input', () => {
    const requested = Number(ui.timeline.value);
    stop(); cancelPending(); clearTimeout(scrubTimer);
    index = requested; controls();
    scrubTimer = setTimeout(() => select(index), 150);
  });
  ui.previous.addEventListener('click', () => {stop();clearTimeout(scrubTimer);select(index-1);});
  ui.next.addEventListener('click', () => {stop();clearTimeout(scrubTimer);select(index+1);});
  ui.latest.addEventListener('click', () => {stop();clearTimeout(scrubTimer);select(COUNT-1);refresh();});
  basemap.on('loading', () => {mapError=false;});
  basemap.on('tileerror', () => {mapError=true;report();});
  window.addEventListener('offline', () => {stop();report();});
  window.addEventListener('online', () => {report();refresh(true);});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {stop();clearTimeout(scrubTimer);}
    else {report();refresh();}
  });
  setInterval(() => {if (!document.hidden) {report();refresh(true);}}, STEP);
};
