/* ZimzRadar 0.1 — current radar proof of concept, not a validated forecast. */
'use strict';
const status = document.getElementById('status');
const locationStatus = document.getElementById('location-status');
const locateButton = document.getElementById('locate');
const PROVIDERS = Object.freeze({
  map: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  radar: 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png'
});
if (!window.L) {
  status.textContent = 'Map library unavailable. Check your connection and reload.';
  locateButton.disabled = true;
} else {
  const map = L.map('map', {maxZoom: 15}).setView([38, -96], 4);
  const basemap = L.tileLayer(PROVIDERS.map, {
    maxZoom: 15, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  let mapError = false;
  let radarError = false;
  function report() {
    if (!navigator.onLine) status.textContent = 'Offline — current radar unavailable.';
    else if (radarError || mapError) status.textContent = 'Some map/radar tiles failed. Do not infer clear skies.';
    else status.textContent = 'Latest-layer request complete; observation time not verified.';
  }
  const radar = L.tileLayer(PROVIDERS.radar, {
    opacity: .75, maxNativeZoom: 10, maxZoom: 15, noWrap: true,
    bounds: [[20, -130], [55, -60]],
    attribution: '<a href="https://mesonet.agron.iastate.edu/">IEM</a> / NOAA NEXRAD'
  });
  radar.on('loading', () => {radarError = false; status.textContent = 'Requesting radar…';});
  radar.on('tileerror', () => {radarError = true; report();});
  radar.on('load', report);
  basemap.on('loading', () => {mapError = false;});
  basemap.on('tileerror', () => {mapError = true; report();});
  radar.addTo(map);
  let marker;
  let accuracyCircle;
  function locate() {
    if (!navigator.geolocation || !window.isSecureContext) {
      locationStatus.textContent = 'Location requires a supported browser and HTTPS or localhost.';
      return;
    }
    locateButton.disabled = true;
    locationStatus.textContent = 'Requesting location…';
    navigator.geolocation.getCurrentPosition(({coords}) => {
      const point = [coords.latitude, coords.longitude];
      if (marker) marker.setLatLng(point);
      else marker = L.circleMarker(point, {radius:7, color:'white', weight:2, fillColor:'#1689ff', fillOpacity:1}).addTo(map);
      if (accuracyCircle) accuracyCircle.setLatLng(point).setRadius(coords.accuracy);
      else accuracyCircle = L.circle(point, {radius:coords.accuracy, color:'#1689ff', fillOpacity:.12, weight:1}).addTo(map);
      map.setView(point, 8);
      locationStatus.textContent = 'Location shown on map.';
      locateButton.disabled = false;
    }, () => {
      locationStatus.textContent = 'Location unavailable. Pan the map or try again.';
      locateButton.disabled = false;
    }, {enableHighAccuracy:false, timeout:12000, maximumAge:60000});
  }
  locateButton.addEventListener('click', locate);
  // Prompt on opening; a denied permission does not prevent normal map use.
  locate();
  window.addEventListener('offline', report);
  window.addEventListener('online', () => { radar.redraw(); });
  // Refresh only in foreground. Respect upstream HTTP caching; no bulk requests.
  setInterval(() => { if (!document.hidden && navigator.onLine) radar.redraw(); }, 300000);
}
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('App shell caching unavailable:', error));
}
