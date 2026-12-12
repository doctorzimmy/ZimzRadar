# START HERE — ZimzRadar

Last updated: 2026-12-12. Version: 0.3.0, feature-complete field-testing baseline. Provisional developer branding: TightWad Software.

## Mission

A cross-platform, ad-free, minimalist radar viewer inspired by Intellicast, without copying proprietary code or assets. See README.md for the original manifesto. The free PWA is the first deliverable; optional native iOS distribution remains a future decision.

## Current implementation

Static HTML/CSS/JavaScript, Leaflet 1.9.4, OpenStreetMap basemap and IEM NEXRAD current imagery. Geolocation is opt-in via browser permission; the default view is continental US. The service worker caches only the app shell, not weather or map tiles. Location stays in browser memory. No backend, analytics, accounts, or API keys.

User confirmed GitHub Pages deployment and visible radar in desktop Firefox. Location permission was granted but the map did not recenter; root cause remains unverified. Version 0.1.1 exposes browser geolocation error codes in the header, allows a 30-second acquisition timeout, and reports approximate accuracy on success. Owner confirmed location and automatic zoom work in iPhone Safari after permissions were corrected; installed Home Screen PWA returns error 1 and has no separate Location Services entry. Version 0.1.2 detects standalone mode and waits for a direct My location tap instead of requesting on launch; Safari retains automatic acquisition. This is an unverified workaround, not a confirmed WebKit fix. Retest with a clean Home Screen installation. Managed desktop Firefox remains denied. No comprehensive integration testing has been completed. The owner verified that a home-screen shortcut with Open as Web App OFF opens Safari and locates successfully. Standalone permission remains denied even with site Location Allow and tap-initiated requests; defer it. v0.2 adds timeline.js, 25 five-minute slots spanning two hours relative to the latest reported mosaic, load-aware playback, pause, previous/next, scrubbing, and Latest. Latest timestamp metadata is attempted from IEM; if unavailable the current live layer remains usable and archive requests use a conservative nominal anchor. Only the latest metadata timestamp is confirmed when available; individual historical frames are labeled requested times. Tile errors/timeouts stop playback and preserve a clearly labeled previous frame. No bulk prefetch; browser HTTP cache only. Test metadata CORS, historical tile retrieval, pan/zoom, frame errors, stale warnings, and Safari playback on a physical phone. This paragraph records historical v0.2 status; see v0.3 acceptance below.

## v0.2.1 handoff

Owner confirmed two-hour playback works on iPhone and provided screenshots of ZimzRadar (06:30 CST mosaic) and NWS (06:27 CST) showing similar precipitation patterns. This is qualitative, local validation only. v0.2.1 shrinks header/footer, replaces location text button with a 44px crosshair, moves successful location accuracy and explanatory links into an accessible information panel, hides routine status boilerplate, and retains visible offline, stale, missing metadata and tile failure warnings. Historical frames remain labeled archive requests. Legend uses interpolated sample colors from the IEM N0Q lookup table (−20 to 70 dBZ); map opacity changes apparent color. ResizeObserver updates Leaflet layout when control heights change. Existing radar endpoints, frame count, playback timing and location request policy unchanged. Historical milestone; FutureCast is now implemented.

## v0.3 handoff

IEM HRRR documentation and live JSON schema verified: model_init_utc, forecast_minute=1080, model_forecast_utc. FutureCast uses explicit REFD tile URLs pinned to one run; next 12 UTC quarter-hours after device now, not initialization. Four-hour maximum model age is a conservative app policy, not a provider guarantee. Past is default; Future and All enable only with usable metadata. Latest restores Past and refreshes. Existing observed endpoints and load-aware tile swap retained. Forecast label is blue; same dBZ palette per IEM documentation. Forecast fields may jump at observed/model transition; no interpolation or blending yet. Test live metadata age, CORS, forecast tiles and modes on iPhone. A stale or unavailable feed must not disable observed radar. No full browser test performed by assistant.

## Field-testing freeze (December 12, 2026)

Owner reports v0.3.0 works perfectly and authorizes locking down the working baseline. No application code, data sources, interface, pricing or privacy changes are included in this documentation milestone. Preserve main for field use; conduct future experiments on separate branches. Do not add features without an identified need. Record observed issues with device/browser, local time and time zone, mode, frame valid time, model initialization when relevant, and expected versus actual behavior. Evaluate forecast skill against subsequent observations; user acceptance is not a forecast accuracy guarantee. No precipitation-type classification or alternative rain/snow palettes are planned. TightWad Software is a working brand, not a registered entity or cleared trademark. Native distribution and pricing remain undecided.

## Prior roadmap (deferred; not a work queue)

1. Verify local map and actual radar requests in Firefox, Safari, and Chrome. Test permission allowed/denied and tile failure. Confirm provider usage policies.
2. Publish a personal test deployment on GitHub Pages, then test the iPhone Home Screen installation, safe areas, gestures, orientation, and location permissions.
3. Verify v0.2 historical tile availability, latest-mosaic metadata response and CORS, timeline controls and playback performance; improve timestamp verification, failure semantics and stale warnings as needed.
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

Corporate branding and philosophy: [TightWad Software manifesto](docs/TIGHTWAD-MANIFESTO.md). Native pricing remains undecided; the manifesto's nominal recurring fee provision is a possible future policy, not a change to the free PWA or the currently approved project constitution.
