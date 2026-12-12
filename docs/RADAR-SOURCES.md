# Radar and map sources

## Observed radar

Iowa Environmental Mesonet (IEM), Iowa State University, mosaics NOAA/NWS NEXRAD observations at nominal five-minute intervals. Use N0Q base reflectivity for the current prototype. Current tile URL candidate:

```
https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png
```

Validate current response, XYZ orientation, zoom limits and actual mosaic time before production. A successful tile request alone does not prove that data is fresh or that all radar sites are reporting. For v0.2 use the documented timestamped N0Q mosaic tiles `https://mesonet.agron.iastate.edu/c/tile.py/1.0.0/ridge::USCOMP-N0Q-YYYYMMDDHHMM/{z}/{x}/{y}.png` (UTC, five-minute slots, stable cache). Latest metadata candidate: `https://mesonet.agron.iastate.edu/data/gis/images/4326/USCOMP/n0q_0.json` (`valid` or `meta.valid`). Direct endpoint checks were unavailable in the development environment; browser CORS, returned schema, and individual archived tile validity remain to be tested. Fall back to the existing live alias and nominal historical slots if metadata fails, explicitly labeling unverified times. Never equate transparent tiles with verified clear skies. Avoid arbitrary cache-busting and bulk tile prefetch.

- https://mesonet.agron.iastate.edu/GIS/radview.phtml
- https://mesonet.agron.iastate.edu/docs/nexrad_mosaic/
- https://mesonet.agron.iastate.edu/ogc/
- https://www.ncei.noaa.gov/products/radar/next-generation-weather-radar

## Reflectivity legend

v0.2.1 uses sampled RGB values from the official composite_n0q lookup table: https://mesonet.agron.iastate.edu/GIS/rasters.php?rid=2 . The compact gradient interpolates selected values from −20 to 70 dBZ (not the entire native −32 to 90 dBZ range). Radar opacity and basemap affect perceived colors; dBZ is reflectivity, not direct rainfall rate. Keep this palette tied to the observed product and recheck if changing providers.

## Forecast reflectivity

IEM HRRR documentation: https://mesonet.agron.iastate.edu/GIS/model.phtml

Metadata candidate: https://mesonet.agron.iastate.edu/data/gis/images/4326/hrrr/refd_1080.json

Explicit tile path template: `hrrr::REFD-Fmmmm-YYYYMMDDHHMM/{z}/{x}/{y}.png`. Lead is minutes (four digits), initialization UTC. Documentation describes 15-minute forecast increments. Verify endpoint availability, CORS, valid times, and model freshness. See FORECAST-METHODOLOGY.md.

## Basemap and libraries

Leaflet 1.9.4 (BSD-2-Clause): https://leafletjs.com/ — prototype uses version-pinned CDN assets.

OpenStreetMap raster tiles: https://tile.openstreetmap.org/{z}/{x}/{y}.png — retain attribution and normal HTTP caching; no bulk/offline tile downloads. Read https://operations.osmfoundation.org/policies/tiles/ before public release. Provider capacity is not guaranteed; replace the provider if needed.

Data sources may change or become unavailable. Public availability is not a service-level guarantee or permission for unbounded traffic. Review terms and contact providers before a broad launch.
