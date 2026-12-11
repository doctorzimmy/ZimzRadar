# START HERE — ZimzRadar

Last updated: 2026-12-11. Version: 0.1.2, standalone location experiment.

## Mission

A cross-platform, ad-free, minimalist radar viewer inspired by Intellicast, without copying proprietary code or assets. See README.md for the original manifesto. The free PWA is the first deliverable; optional native iOS distribution remains a future decision.

## Current implementation

Static HTML/CSS/JavaScript, Leaflet 1.9.4, OpenStreetMap basemap and IEM NEXRAD current imagery. Geolocation is opt-in via browser permission; the default view is continental US. The service worker caches only the app shell, not weather or map tiles. Location stays in browser memory. No backend, analytics, accounts, or API keys.

User confirmed GitHub Pages deployment and visible radar in desktop Firefox. Location permission was granted but the map did not recenter; root cause remains unverified. Version 0.1.1 exposes browser geolocation error codes in the header, allows a 30-second acquisition timeout, and reports approximate accuracy on success. Owner confirmed location and automatic zoom work in iPhone Safari after permissions were corrected; installed Home Screen PWA returns error 1 and has no separate Location Services entry. Version 0.1.2 detects standalone mode and waits for a direct My location tap instead of requesting on launch; Safari retains automatic acquisition. This is an unverified workaround, not a confirmed WebKit fix. Retest with a clean Home Screen installation. Managed desktop Firefox remains denied. No comprehensive integration testing has been completed. No historical or forecast animation exists yet. Current-tile mode does not establish observation age; the app explicitly says so. Do not describe this as a finished radar application.

## Next work, in order

1. Verify local map and actual radar requests in Firefox, Safari, and Chrome. Test permission allowed/denied and tile failure. Confirm provider usage policies.
2. Publish a personal test deployment on GitHub Pages, then test the iPhone Home Screen installation, safe areas, gestures, orientation, and location permissions.
3. Establish reliable observed radar timestamps and coverage/error semantics; implement timestamped imagery for a two-hour history and display stale data warnings.
4. Read IEM HRRR metadata and verify its availability and freshness (including possible NOAA model transitions). Build forecast frames for actual valid times up to three hours ahead, in 15-minute steps. Use a single explicit model run per sequence.
5. Build one scrubbable timeline with play/pause and clearly separated observed and modeled periods. Handle missing frames and avoid excessive tile requests. Verify UTC, local time and daylight saving handling.
6. Improve caching, accessibility and privacy; test on physical iPhone and Android. Contact data providers before promoting public use; review open-source license and release readiness.
7. Consider native SwiftUI/MapKit iOS edition, with no recurring charge or ads. The PWA stays free. A nominal one-time App Store price is optional, not decided.
8. Separately explore pySTEPS nowcasting and model blending, only after benchmarking against observations. No claim of Intellicast-equivalent skill without validation.

## Local development

From the repository root: `python -m http.server 8000` (Windows) or `python3 -m http.server 8000` (macOS/Linux). Browse to http://localhost:8000. Use browser developer tools for requests/errors. Service worker updates may require closing/reopening the app or clearing local site data during development.

## GitHub setup

Create an empty public repository named ZimzRadar under doctorzimmy. From the extracted project directory:

```sh
git init -b main
git add .
git commit -m "Initialize ZimzRadar project"
git remote add origin https://github.com/doctorzimmy/ZimzRadar.git
git push -u origin main
```

Alternatively, with authenticated GitHub CLI, use `gh repo create doctorzimmy/ZimzRadar --public --source=. --remote=origin --push` instead of the remote and push commands.

For Pages: Settings → Pages → Deploy from a branch → main → /(root) → Save. Expected address: https://doctorzimmy.github.io/ZimzRadar/ (not live until deployment succeeds). Test HTTPS before sharing. On iPhone, Safari → Share → Add to Home Screen.

## Development standards

Keep provider-specific code isolated; use explicit UTC timestamps and local time for display. Document nontrivial decisions. Never silently replace missing imagery with a clear-sky frame. Distinguish download time from observation time. No bulk prefetch of public map tiles. Keep credentials out of source. Update this handoff after each milestone. License selection is pending owner approval; do not assume third-party imagery is covered by the eventual code license.
