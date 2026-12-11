# Privacy — development draft

ZimzRadar does not implement accounts, advertising, analytics, or a location history. If you grant browser location access, the prototype uses the coordinates in memory to center the map and draw your position. It does not send a separate GPS coordinate record to a ZimzRadar server. You may deny location access and navigate manually.

The app loads third-party map/radar tiles and Leaflet assets, and is intended to be hosted on GitHub Pages. Those services receive ordinary network information such as your IP address, browser details, and (for tile requests) map tile coordinates, which may reveal the area you are viewing. Their own policies apply. ZimzRadar cannot promise that those providers retain no logs. The service worker caches only same-origin application files, not location history or tile imagery.

Review this notice against the final implementation and provider policies before public release. This is not a final App Store privacy disclosure.
