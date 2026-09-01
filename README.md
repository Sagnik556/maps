# AeroPulse — Pollution Heatmap & Predictive Analytics Platform

AeroPulse is a state-of-the-art geospatial air quality monitoring and predictive analytics dashboard built to analyze real-time atmospheric pollution and project upcoming areas of high pollution.

## Features
- **Real-Time & Predictive Heatmap**: Smooth color gradient heatmap (Good -> Hazardous) with Leaflet.js and CartoDB Dark Matter tiles.
- **Predictive Scrubber Engine**: Scrub between Live Observed Data, +6h, +12h, +24h, +3d, and +7d forecasts with animated simulation playback.
- **Multi-Pollutant Selectors**: AQI, PM2.5, PM10, NO2, CO, and Ground Ozone (O3).
- **Interactive Trend Charts**: Chart.js integration showing 7-day AQI trajectory for any selected region.
- **Custom CSV/JSON Import**: Load custom monitoring station datasets on the fly.
- **Report Exporter**: Export analytics data in structured JSON format.

## Running Locally
Open `index.html` directly in your browser or start a local server:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
