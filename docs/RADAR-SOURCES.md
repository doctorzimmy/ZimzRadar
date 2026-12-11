# Radar and map sources

## Observed radar

Iowa Environmental Mesonet (IEM), Iowa State University, mosaics NOAA/NWS NEXRAD observations at nominal five-minute intervals. Use N0Q base reflectivity for the current prototype. Current tile URL candidate:

```
https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png
```

Validate current response, XYZ orientation, zoom limits and actual mosaic time before production. A successful tile request alone does not prove that data is fresh or that all radar sites are reporting. Archive/WMS-T is documented for N0R; investigate timestamped N0Q support before choosing the history endpoint. Avoid arbitrary cache-busting and tile prefetch.

- https://mesonet.agron.iastate.edu/GIS/radview.phtml
- https://mesonet.agron.iastate.edu/docs/nexrad_mosaic/
- https://mesonet.agron.iastate.edu/ogc/
- https://www.ncei.noaa.gov/products/radar/next-generation-weather-radar

## Forecast reflectivity

IEM HRRR documentation: https://mesonet.agron.iastate.edu/GIS/model.phtml

Metadata candidate: https://mesonet.agron.iastate.edu/data/gis/images/4326/hrrr/refd_1080.json

Explicit tile path template: `hrrr::REFD-Fmmmm-YYYYMMDDHHMM/{z}/{x}/{y}.png`. Lead is minutes (four digits), initialization UTC. Documentation describes 15-minute forecast increments. Verify endpoint availability, CORS, valid times, and model freshness. See FORECAST-METHODOLOGY.md.

## Basemap and libraries

Leaflet 1.9.4 (BSD-2-Clause): https://leafletjs.com/ — prototype uses version-pinned CDN assets.

OpenStreetMap raster tiles: https://tile.openstreetmap.org/{z}/{x}/{y}.png — retain attribution and normal HTTP caching; no bulk/offline tile downloads. Read https://operations.osmfoundation.org/policies/tiles/ before public release. Provider capacity is not guaranteed; replace the provider if needed.

Data sources may change or become unavailable. Public availability is not a service-level guarantee or permission for unbounded traffic. Review terms and contact providers before a broad launch.
