# Weather App

A detailed, responsive weather forecast app built with vanilla HTML, CSS and JavaScript. It uses the free [Open-Meteo](https://open-meteo.com/) API for geocoding and forecast data and deploys to [Cloudflare Pages](https://pages.cloudflare.com/).

**Live demo:** [weather-page-a5n.pages.dev](https://weather-page-a5n.pages.dev/)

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

## Links

- **Live demo:** [https://weather-page-a5n.pages.dev/](https://weather-page-a5n.pages.dev/)
- **Repository:** [github.com/bahruzmammaddev/Weather-Page](https://github.com/bahruzmammaddev/Weather-Page)
- **Issues:** [github.com/bahruzmammaddev/Weather-Page/issues](https://github.com/bahruzmammaddev/Weather-Page/issues)
- **Open-Meteo API docs:** [open-meteo.com/en/docs](https://open-meteo.com/en/docs)
- **Cloudflare Pages docs:** [developers.cloudflare.com/pages](https://developers.cloudflare.com/pages/)

## Support

- Found a bug or have a feature idea? [Open an issue](https://github.com/bahruzmammaddev/Weather-Page/issues).
- Questions or feedback: [bahruzmammadov.dev@gmail.com](mailto:bahruzmammadov.dev@gmail.com) or [@bahruzmammaddev](https://github.com/bahruzmammaddev) on GitHub.
- If this project helped you, consider giving it a ⭐ on GitHub.

## Acknowledgements

Weather and geocoding data provided by [Open-Meteo](https://open-meteo.com/). Hosting provided by [Cloudflare Pages](https://pages.cloudflare.com/).
