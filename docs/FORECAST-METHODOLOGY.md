# Forecast methodology (design, not implementation)

Version 1 target: two hours of observed radar and three hours of forecast reflectivity relative to the current time, not relative to model initialization. Use a clearly labeled single timeline.

## Baseline

Start with IEM's HRRR simulated reflectivity (REFD), whose palette is intended to match N0Q. Read the latest complete model cycle metadata; choose valid times from initialization + lead minutes, not from the time the user opens the app. Choose only available valid times. Keep the same cycle for a sequence and display its age. Do not invent frames if data is missing. Forecast imagery is not measured radar and may disagree with recent observations. Investigate NOAA RRFS as an alternate source if needed.

## Later research

Intellicast-inspired nowcasting, not a clone: estimate precipitation motion using optical flow on recent observations, advect the field, and blend with numerical prediction at longer horizons. Explore pySTEPS (https://github.com/pySTEPS/pysteps), preferably in Python on Ubuntu. Reference: https://doi.org/10.5194/gmd-12-4185-2019.

Use time-aligned held-out observations to compare persistence, advection, numerical model and blended forecasts. Evaluate threshold-based skill and spatial scores (e.g., fractions skill score) by lead time, weather regime and region. Tune only on training data. Document latency, missing data, projection, units, and model assumptions. No performance equivalence with commercial forecasts is asserted. Dedicated compute may cost money; do not add recurring infrastructure until justified.
