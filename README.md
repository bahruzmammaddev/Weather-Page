# Weather App

A detailed, responsive weather forecast app built with vanilla HTML, CSS and JavaScript. It uses the free [Open-Meteo](https://open-meteo.com/) API for geocoding and forecast data and deploys to [Cloudflare Pages](https://pages.cloudflare.com/).

[![Deploy to Cloudflare Pages](https://github.com/bahruzmammaddev/Weather-Page/actions/workflows/deploy.yml/badge.svg)](https://github.com/bahruzmammaddev/Weather-Page/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-weather--page--a5n.pages.dev-0b63ce?style=flat-square)](https://weather-page-a5n.pages.dev/)

**Live demo:** [weather-page-a5n.pages.dev](https://weather-page-a5n.pages.dev/)

## Table of Contents

- [About](#about)
- [Demo](#demo)
- [Features](#features)
- [Directions (How to use)](#directions-how-to-use)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [APIs](#apis)
- [Deployment](#deployment)
- [Updates](#updates)
- [Links](#links)
- [Support](#support)
- [Acknowledgements](#acknowledgements)

## About

**Weather App** is a lightweight, dependency-free weather dashboard that gives a complete picture of current conditions and the days ahead. You search for a city and get current weather, a 24-hour hourly forecast, a 7-day outlook and a grid of detailed weather metrics — all in one responsive card.

What makes it different:

- **No frameworks, no build step** — plain HTML, CSS and JavaScript that runs directly in the browser.
- **Flat, theme-aware design** — a solid-color light and dark interface with custom properties, no CSS gradients.
- **Animated atmosphere** — sun, moon, stars, clouds, rain, snow, fog and lightning effects react to the real weather and day/night state.
- **Accessible by design** — semantic landmarks, screen-reader announcements, keyboard-friendly controls, focus indicators, reduced-motion and high-contrast support.
- **Reliable requests** — timeouts, request cancellation, API response validation and clear error messages.
- **Free and open data** — powered by the Open-Meteo forecast and geocoding APIs, hosted on Cloudflare Pages.

**Author:** [Bahruz Mammadov](https://github.com/bahruzmammaddev)

## Demo

All demo screenshots are stored in [`docs/imgs`](docs/imgs).

| Light theme — desktop | Dark theme — desktop (rain) |
| --- | --- |
| ![Light theme weather app showing current weather, hourly and 7-day forecast for Baku](docs/imgs/demo-1.png) | ![Dark theme weather app showing rain forecast for New York](docs/imgs/demo-2.png) |
| **Light theme — mobile (snow)** | **Dark theme — mobile (clear night)** |
| ![Light theme mobile weather app showing snow forecast for Astana](docs/imgs/demo-3.png) | ![Dark theme mobile weather app showing clear night forecast for Los Angeles](docs/imgs/demo-4.png) |

## Features

- **Current conditions** — temperature, feels-like temperature, condition, high/low and local update time.
- **Hourly forecast** — next 24 hours with weather icon, temperature and precipitation probability.
- **7-day forecast** — day-by-day condition, precipitation probability, low/high temperatures and a temperature range bar.
- **Weather details** — feels like, humidity and dew point, wind speed/direction/gusts, precipitation, UV index, pressure and cloud cover, visibility, sunrise and sunset.
- **Animated weather effects** — sun, moon and stars, drifting clouds, rain, snow, fog and lightning, matched to the current weather and day/night state.
- **Light & dark themes** — follows `prefers-color-scheme` by default, with a manual toggle persisted in `localStorage`.
- **°C / °F switch** — converts temperatures, dew point and wind speed.
- **Accessibility** — skip link, semantic landmarks and headings, screen-reader labels, live regions for status/errors, visible focus styles, reduced-motion and high-contrast support.
- **Resilient requests** — request timeout, stale request cancellation, validation of API responses and distinct error messages for network, rate-limit and server errors.

## Directions (How to use)

1. **Open the app** — visit the [live demo](https://weather-page-a5n.pages.dev/) or run it locally (see [Getting started](#getting-started)).
2. **Search for a city** — type an English city name (for example `Baku`, `New York`, `Astana` or `Los Angeles`) and press **Enter** or the **Search** button.
3. **Read the current weather** — the hero card shows the city, condition, temperature, feels-like temperature and today's high/low.
4. **Scroll the hourly forecast** — swipe or scroll horizontally through the next 24 hours, including precipitation chances.
5. **Check the 7-day outlook** — each row shows the day, condition icon, rain chance, low/high and a range bar.
6. **Explore the weather details** — the details grid lists wind, humidity, UV index, pressure, visibility, sunrise/sunset and more.
7. **Switch units** — use the **°C / °F** button in the header; all temperatures, dew point and wind values update instantly.
8. **Change the theme** — use the moon/sun button in the header to switch between light and dark themes. Your choice is saved in the browser.
9. **Search again** — enter another city at any time; an in-flight request is cancelled automatically when you start a new search.

**Troubleshooting**

- **City not found** — try the English spelling or a larger nearby city.
- **Network error** — check your internet connection and try again.
- **Too many requests** — wait a moment and retry.
- **Request timed out** — the request has a 10-second timeout; retry the search.

## Tech stack

- HTML5, CSS3 (custom properties, solid-color flat theme, no CSS frameworks)
- Vanilla JavaScript (no dependencies, no build step)
- [Open-Meteo](https://open-meteo.com/) geocoding and forecast APIs
- [Cloudflare Pages](https://pages.cloudflare.com/) + GitHub Actions for deployment
- Inline SVG icons

## Getting started

No build step or dependencies are required.

```bash
git clone https://github.com/bahruzmammaddev/Weather-Page.git
cd Weather-Page

# Serve the static files locally
python3 -m http.server 4173
```

Then open <http://localhost:4173> in your browser. You can also open `index.html` directly.

## Project structure

```text
Weather-Page/
├── .github/
│   └── workflows/
│       └── deploy.yml        # Deploy static site to Cloudflare Pages
├── docs/
│   └── imgs/                 # Demo screenshots
│       ├── demo-1.png
│       ├── demo-2.png
│       ├── demo-3.png
│       └── demo-4.png
├── scripts/
│   └── script.js             # Fetching, rendering, themes, effects, a11y
├── styles/
│   └── style.css             # Flat light/dark themes and animations
├── index.html
├── README.md
├── .gitignore
└── .prettierrc
```

## APIs

- **Geocoding:** `https://geocoding-api.open-meteo.com/v1/search`
- **Forecast:** `https://api.open-meteo.com/v1/forecast`

Current weather, hourly data (`temperature_2m`, `weather_code`, `precipitation_probability`, `is_day`, `dew_point_2m`, `uv_index`, `visibility`) and daily data (`weather_code`, `temperature_2m_max`, `temperature_2m_min`, `sunrise`, `sunset`, `uv_index_max`, `precipitation_probability_max`) are requested with automatic timezone and metric units.

## Deployment

The workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) deploys the site to Cloudflare Pages on every push to `master` and can also be triggered manually.

Repository secrets required:

| Secret | Description |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with **Cloudflare Pages: Edit** permission |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |

For a manual deployment:

```bash
mkdir -p dist
cp index.html dist/
cp -r scripts styles dist/

npx wrangler pages deploy dist --project-name=weather-page --branch=master
```

## Updates

Recent updates:

- **Docs & screenshots** — refreshed `docs/imgs/demo-1.png` … `demo-4.png` from the live deployment and expanded the README with About, Directions, Updates and support links.
- **UI rebuild** — flat solid-color design (no gradients), light/dark theme toggle, inline SVG icons, hourly/7-day forecasts and weather details.
- **Accessibility pass** — landmarks, live regions, screen-reader labels, focus styles, reduced-motion and high-contrast support.
- **Cloudflare Pages deployment** — GitHub Actions workflow added; deployments run on every push to `master`.
- **Deployment hardening** — request timeout, stale-request cancellation and clearer API error handling.

Follow the latest updates:

- [Commit history](https://github.com/bahruzmammaddev/Weather-Page/commits/master)
- [Cloudflare Pages deployment runs](https://github.com/bahruzmammaddev/Weather-Page/actions/workflows/deploy.yml)
- [Live demo — always the latest deployment](https://weather-page-a5n.pages.dev/)
- [Open issues](https://github.com/bahruzmammaddev/Weather-Page/issues)

## Links

- **Live demo:** [https://weather-page-a5n.pages.dev/](https://weather-page-a5n.pages.dev/)
- **Repository:** [github.com/bahruzmammaddev/Weather-Page](https://github.com/bahruzmammaddev/Weather-Page)
- **Issues:** [github.com/bahruzmammaddev/Weather-Page/issues](https://github.com/bahruzmammaddev/Weather-Page/issues)
- **Open-Meteo API docs:** [open-meteo.com/en/docs](https://open-meteo.com/en/docs)
- **Cloudflare Pages docs:** [developers.cloudflare.com/pages](https://developers.cloudflare.com/pages/)
- **Profile:** [github.com/bahruzmammaddev](https://github.com/bahruzmammaddev)

## Support

- Found a bug or have a feature idea? [Open an issue](https://github.com/bahruzmammaddev/Weather-Page/issues).
- Questions or feedback: [bahruzmammadov.dev@gmail.com](mailto:bahruzmammadov.dev@gmail.com) or [@bahruzmammaddev](https://github.com/bahruzmammaddev) on GitHub.
- If this project helped you, consider giving it a ⭐ on GitHub.

## Acknowledgements

Weather and geocoding data provided by [Open-Meteo](https://open-meteo.com/). Hosting provided by [Cloudflare Pages](https://pages.cloudflare.com/).
