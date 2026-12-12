# Forecast methodology (v0.3 baseline implemented; device verification pending)

Version 1 target: two hours of observed radar and three hours of forecast reflectivity relative to the current time, not relative to model initialization. Use a clearly labeled single timeline.

## Baseline

Start with IEM's HRRR simulated reflectivity (REFD), whose palette is intended to match N0Q. Read the latest complete model cycle metadata; choose valid times from initialization + lead minutes, not from the time the user opens the app. Choose only available valid times. Keep the same cycle for a sequence and display its age. Do not invent frames if data is missing. Forecast imagery is not measured radar and may disagree with recent observations. Investigate NOAA RRFS as an alternate source if needed.

## v0.3 implementation

IEM metadata: https://mesonet.agron.iastate.edu/data/gis/images/4326/hrrr/refd_1080.json . Read model_init_utc, forecast_minute and model_forecast_utc; require a consistent 1080-minute horizon and reject model runs older than four hours. Generate 12 quarter-hour valid times strictly after device now and no later than now + 3 hours. Compute lead=(valid-init)/60000 and format as four digits. Use a single explicit run for all frames: https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/hrrr::REFD-Fmmmm-YYYYMMDDHHMM/{z}/{x}/{y}.png . Past/Future/All modes share the load-aware player. Default Past; Latest refreshes. The model may differ substantially from actual radar; this is simulated 1000 m AGL reflectivity, not radar advection. Source: https://mesonet.agron.iastate.edu/GIS/model.phtml . Metadata response schema checked; tile availability, model freshness, CORS and device performance not yet independently verified. No backend or subscriptions introduced.

## Later research

Intellicast-inspired nowcasting, not a clone: estimate precipitation motion using optical flow on recent observations, advect the field, and blend with numerical prediction at longer horizons. Explore pySTEPS (https://github.com/pySTEPS/pysteps), preferably in Python on Ubuntu. Reference: https://doi.org/10.5194/gmd-12-4185-2019.

Use time-aligned held-out observations to compare persistence, advection, numerical model and blended forecasts. Evaluate threshold-based skill and spatial scores (e.g., fractions skill score) by lead time, weather regime and region. Tune only on training data. Document latency, missing data, projection, units, and model assumptions. No performance equivalence with commercial forecasts is asserted. Dedicated compute may cost money; do not add recurring infrastructure until justified.
