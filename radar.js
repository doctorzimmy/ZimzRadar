/* ZimzRadar 0.2.1 — map and location controller. */
'use strict';
const status = document.getElementById('status');
const locationStatus = document.getElementById('location-status');
const locateButton = document.getElementById('locate');
const infoButton = document.getElementById('info');
const infoPanel = document.getElementById('info-panel');
const locationDetail = document.getElementById('location-detail');
infoButton.addEventListener('click', () => {
  infoPanel.hidden = !infoPanel.hidden;
  infoButton.setAttribute('aria-expanded', String(!infoPanel.hidden));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !infoPanel.hidden) {
    infoPanel.hidden = true;
    infoButton.setAttribute('aria-expanded', 'false');
    infoButton.focus();
  }
});
const PROVIDERS = Object.freeze({
  map: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
});
if (!window.L) {
  status.textContent = 'Map library unavailable. Check your connection and reload.';
  locateButton.disabled = true;
} else {
  const map = L.map('map', {maxZoom: 15}).setView([38, -96], 4);
  const basemap = L.tileLayer(PROVIDERS.map, {
    maxZoom: 15, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  window.installRadarTimeline(map, basemap, L);
  // Header/footer warnings change available map height; keep Leaflet aligned.
  if (window.ResizeObserver) new ResizeObserver(() => map.invalidateSize({pan:false})).observe(map.getContainer());
  // iOS Home Screen web apps can have separate permission state from Safari.
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let marker;
  let accuracyCircle;
  // Permission does not guarantee the browser can determine a position.
  // Keep exact coordinates in memory; never log or send them to a location API.
  function locate() {
    if (locateButton.disabled) return;
    if (!navigator.geolocation || !window.isSecureContext) {
      locationStatus.textContent = 'Location requires a supported browser and HTTPS.';
      return;
    }
    locateButton.disabled = true;
    locateButton.setAttribute('aria-busy', 'true');
    locationStatus.textContent = 'Requesting location…';

    function finish() {
      locateButton.disabled = false;
      locateButton.removeAttribute('aria-busy');
    }

    function success({coords}) {
      const point = [coords.latitude, coords.longitude];
      if (marker) marker.setLatLng(point);
      else marker = L.circleMarker(point, {radius:7, color:'white', weight:2, fillColor:'#1689ff', fillOpacity:1}).addTo(map);
      if (accuracyCircle) accuracyCircle.setLatLng(point).setRadius(coords.accuracy);
      else accuracyCircle = L.circle(point, {radius:coords.accuracy, color:'#1689ff', fillOpacity:.12, weight:1}).addTo(map);
      // Center on the returned position and avoid false precision for coarse fixes.
      map.invalidateSize({pan:false});
      map.setView(point, coords.accuracy > 50000 ? 6 : 8);
      const accuracy = coords.accuracy >= 1000
        ? (coords.accuracy / 1000).toFixed(1) + ' km'
        : Math.round(coords.accuracy) + ' m';
      locationDetail.textContent = 'Located (accuracy ±' + accuracy + ').';
      locationStatus.textContent = '';
      map.invalidateSize({pan:false});
      finish();
    }

    function failure(error) {
      const messages = {
        1: standalone ? 'Location denied (1) in installed app. You can still pan and zoom.' : 'Location denied (1). Check browser and OS permissions.',
        2: 'Position unavailable (2). Check OS location services or try another browser.',
        3: 'Location timed out (3). Tap My location to retry.'
      };
      locationStatus.textContent = messages[error.code] || 'Location unavailable. Pan manually or retry.';
      locationDetail.textContent = locationStatus.textContent;
      console.warn('Geolocation failed:', error.code, error.message);
      finish();
    }

    navigator.geolocation.getCurrentPosition(success, failure, {
      enableHighAccuracy:false, timeout:30000, maximumAge:60000
    });
  }
  locateButton.addEventListener('click', locate);
  // Test explicit user interaction for installed web apps; do not prompt during launch.
  if (standalone) locationStatus.textContent = 'Tap My location to center the radar.';
  else locate();
}
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('App shell caching unavailable:', error));
}
