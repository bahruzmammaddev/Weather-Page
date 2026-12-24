const searchForm = document.querySelector(".search");
const searchButton = document.querySelector(".search button");
const cityInput = document.querySelector("#cityInput");
const inputError = document.querySelector("#inputError");
const statusMessage = document.querySelector("#statusMessage");
const themeToggle = document.querySelector("#themeToggle");
const unitToggle = document.querySelector("#unitToggle");
const weatherCard = document.querySelector("#weatherCard");
const weatherIconElement = document.querySelector("#weatherIcon");
const cityElement = document.querySelector("#city");
const conditionElement = document.querySelector("#condition");
const temperatureElement = document.querySelector("#temperature");
const feelsLikeElement = document.querySelector("#feelsLike");
const tempHighElement = document.querySelector("#tempHigh");
const tempLowElement = document.querySelector("#tempLow");
const updatedElement = document.querySelector("#updated");
const emptyState = document.querySelector("#emptyState");
const skeleton = document.querySelector("#skeleton");
const hourlySection = document.querySelector("#hourlySection");
const hourlyList = document.querySelector("#hourlyList");
const dailySection = document.querySelector("#dailySection");
const dailyList = document.querySelector("#dailyList");
const detailsSection = document.querySelector("#detailsSection");
const detailsGrid = document.querySelector("#detailsGrid");
const fxStars = document.querySelector("#fxStars");
const fxPrecipitation = document.querySelector("#fxPrecipitation");

const REQUEST_TIMEOUT = 10000;

const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l-1.41-1.41"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  "partly-cloudy":
    '<path d="M12 2.5V4M5.2 5.2l1.06 1.06M2.5 12H4M8 8.2a3.8 3.8 0 1 1 7.2 1.6"/><path d="M17.5 20H7.8a5.5 5.5 0 0 1-.8-10.94A6.5 6.5 0 0 1 19 11.4a4.3 4.3 0 0 1-1.5 8.6Z"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  fog: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M16 17H7M17 21H9"/>',
  drizzle:
    '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M8 16v.01M8 20v.01M12 17v.01M12 21v.01M16 16v.01M16 20v.01"/>',
  rain: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M16 14v6M8 14v6M12 16v6"/>',
  snow: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M8 15h.01M8 19h.01M12 17h.01M12 21h.01M16 15h.01M16 19h.01"/>',
  storm:
    '<path d="M4 13.9A7 7 0 1 1 15.71 7h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M13 12l-3 5h4l-3 5"/>',
  thermometer:
    '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
  droplet:
    '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7Z"/>',
  wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  umbrella:
    '<path d="M22 12a10 10 0 0 0-20 0ZM12 12v8a2 2 0 0 0 4 0M12 2v1"/>',
  gauge: '<path d="M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  sunrise:
    '<path d="M12 2v8M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0"/>'
};

const state = {
  unit: "C",
  location: null,
  weather: null,
  request: null
};

const WEATHER_CONDITIONS = {
  0: { label: "Clear sky", icon: "sun", nightIcon: "moon", theme: "clear" },
  1: {
    label: "Mainly clear",
    icon: "sun",
    nightIcon: "moon",
    theme: "clear"
  },
  2: {
    label: "Partly cloudy",
    icon: "partly-cloudy",
    nightIcon: "cloud",
    theme: "cloudy"
  },
  3: { label: "Overcast", icon: "cloud", theme: "cloudy" },
  45: { label: "Fog", icon: "fog", theme: "fog" },
  48: { label: "Rime fog", icon: "fog", theme: "fog" },
  51: { label: "Light drizzle", icon: "drizzle", theme: "drizzle" },
  53: { label: "Moderate drizzle", icon: "drizzle", theme: "drizzle" },
  55: { label: "Dense drizzle", icon: "rain", theme: "drizzle" },
  56: { label: "Light freezing drizzle", icon: "snow", theme: "snow" },
  57: { label: "Dense freezing drizzle", icon: "snow", theme: "snow" },
  61: { label: "Slight rain", icon: "rain", theme: "rain" },
  63: { label: "Moderate rain", icon: "rain", theme: "rain" },
  65: { label: "Heavy rain", icon: "rain", theme: "rain" },
  66: { label: "Light freezing rain", icon: "snow", theme: "snow" },
  67: { label: "Heavy freezing rain", icon: "snow", theme: "snow" },
  71: { label: "Slight snow", icon: "snow", theme: "snow" },
  73: { label: "Moderate snow", icon: "snow", theme: "snow" },
  75: { label: "Heavy snow", icon: "snow", theme: "snow" },
  77: { label: "Snow grains", icon: "snow", theme: "snow" },
  80: { label: "Rain showers", icon: "rain", theme: "rain" },
  81: { label: "Moderate rain showers", icon: "rain", theme: "rain" },
  82: { label: "Heavy rain showers", icon: "storm", theme: "rain" },
  85: { label: "Snow showers", icon: "snow", theme: "snow" },
  86: { label: "Heavy snow showers", icon: "snow", theme: "snow" },
  95: { label: "Thunderstorm", icon: "storm", theme: "storm" },
  96: { label: "Thunderstorm with hail", icon: "storm", theme: "storm" },
  99: { label: "Thunderstorm with heavy hail", icon: "storm", theme: "storm" }
};

const WIND_DIRECTIONS = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW"
];

class WeatherError extends Error {}

init();

function init() {
  createEffectElements();
  bindEvents();
  syncTheme();

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", (event) => {
    if (getStoredTheme()) return;
    applyTheme(event.matches ? "dark" : "light", false);
  });
}

function bindEvents() {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    clearError();

    if (!city) {
      showError("Please enter a city.");
      cityInput.focus();
      return;
    }

    getWeather(city);
  });

  cityInput.addEventListener("input", clearError);
  unitToggle.addEventListener("click", toggleUnit);
  themeToggle.addEventListener("click", toggleTheme);
}

function getStoredTheme() {
  try {
    const value = localStorage.getItem("weather-theme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getCurrentTheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;

  if (persist) {
    try {
      localStorage.setItem("weather-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }

  syncTheme();
}

function syncTheme() {
  const theme = getCurrentTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  themeToggle.setAttribute("title", `Switch to ${nextTheme} theme`);
}

function toggleTheme() {
  const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  announce(`${nextTheme === "dark" ? "Dark" : "Light"} theme enabled.`);
}

function toggleUnit() {
  state.unit = state.unit === "C" ? "F" : "C";
  unitToggle.textContent = `°${state.unit}`;
  unitToggle.setAttribute(
    "aria-label",
    `Switch to ${state.unit === "C" ? "Fahrenheit" : "Celsius"}`
  );

  if (state.location && state.weather) {
    displayWeather(state.location, state.weather);
    announce(
      `Showing temperatures in ${state.unit === "C" ? "Celsius" : "Fahrenheit"}.`
    );
  }
}

function iconSvg(name, extraClass = "") {
  const content = ICONS[name] || ICONS.cloud;
  const className = ["icon", extraClass].filter(Boolean).join(" ");

  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${content}</svg>`;
}

let announceTimer = null;

function announce(message) {
  statusMessage.textContent = "";
  window.clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => {
    statusMessage.textContent = message;
  }, 40);
}

function createEffectElements() {
  for (let i = 0; i < 60; i++) {
    const drop = document.createElement("span");
    drop.className = "rain-drop";
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDelay = `${-Math.random() * 0.8}s`;
    drop.style.animationDuration = `${0.55 + Math.random() * 0.6}s`;
    drop.style.opacity = `${0.35 + Math.random() * 0.55}`;
    fxPrecipitation.appendChild(drop);
  }

  for (let i = 0; i < 36; i++) {
    const flake = document.createElement("span");
    flake.className = "snow-flake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "•";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${8 + Math.random() * 12}px`;
    flake.style.animationDelay = `${-Math.random() * 7}s`;
    flake.style.animationDuration = `${5 + Math.random() * 6}s`;
    fxPrecipitation.appendChild(flake);
  }

  for (let i = 0; i < 42; i++) {
    const star = document.createElement("span");
    star.className = "fx-star";
    star.style.top = `${Math.random() * 65}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.width = star.style.height = `${1 + Math.random() * 2}px`;
    star.style.animationDuration = `${2 + Math.random() * 3.5}s`;
    star.style.animationDelay = `${-Math.random() * 4}s`;
    fxStars.appendChild(star);
  }
}

function showError(message) {
  inputError.textContent = message;
  cityInput.classList.add("input-error-border");
  cityInput.setAttribute("aria-invalid", "true");
  hideResults();
  emptyState.hidden = false;
}

function clearError() {
  inputError.textContent = "";
  cityInput.classList.remove("input-error-border");
  cityInput.setAttribute("aria-invalid", "false");
}

function hideResults() {
  weatherCard.hidden = true;
  hourlySection.hidden = true;
  dailySection.hidden = true;
  detailsSection.hidden = true;
}

function setLoading(isLoading) {
  searchButton.classList.toggle("is-loading", isLoading);
  searchForm.setAttribute("aria-busy", String(isLoading));
  searchButton.setAttribute("aria-busy", String(isLoading));
  skeleton.hidden = !isLoading;

  if (isLoading) {
    hideResults();
    emptyState.hidden = true;
  }
}

async function fetchJson(url, signal, serviceName) {
  let response;

  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }
    throw new WeatherError(
      "Network error. Check your internet connection and try again."
    );
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new WeatherError(
        "Too many requests right now. Please wait a moment and try again."
      );
    }

    if (response.status >= 500) {
      throw new WeatherError(
        `The ${serviceName} service is unavailable right now. Please try again later.`
      );
    }

    throw new WeatherError(
      `Could not reach the ${serviceName} service. Please try again.`
    );
  }

  try {
    return await response.json();
  } catch {
    throw new WeatherError("Received an invalid response. Please try again.");
  }
}

async function getWeather(city) {
  if (state.request) {
    state.request.controller.abort();
  }

  const request = {
    controller: new AbortController(),
    timedOut: false,
    city
  };
  state.request = request;

  const timeoutId = setTimeout(() => {
    request.timedOut = true;
    request.controller.abort();
  }, REQUEST_TIMEOUT);

  setLoading(true);
  clearError();
  announce(`Loading weather for ${city}.`);

  try {
    const locationUrl =
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}` +
      "&count=1&language=en&format=json";

    const locationData = await fetchJson(
      locationUrl,
      request.controller.signal,
      "location"
    );

    if (state.request !== request) return;

    const location = locationData?.results?.[0];

    if (
      !location ||
      typeof location.latitude !== "number" ||
      typeof location.longitude !== "number"
    ) {
      showError("City not found.");
      return;
    }

    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}` +
      `&longitude=${location.longitude}` +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature," +
      "is_day,precipitation,weather_code,cloud_cover,pressure_msl," +
      "wind_speed_10m,wind_direction_10m,wind_gusts_10m" +
      "&hourly=temperature_2m,weather_code,precipitation_probability," +
      "is_day,dew_point_2m,uv_index,visibility" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise," +
      "sunset,uv_index_max,precipitation_probability_max" +
      "&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto" +
      "&forecast_days=7";

    const weatherData = await fetchJson(
      weatherUrl,
      request.controller.signal,
      "weather"
    );

    if (state.request !== request) return;

    if (!weatherData?.current) {
      throw new WeatherError(
        "Weather data is missing for this location. Please try another city."
      );
    }

    displayWeather(location, weatherData);
    announceWeatherSummary();

    if (cityInput.value.trim() === request.city) {
      cityInput.value = "";
    }
  } catch (error) {
    if (state.request !== request) return;

    if (request.timedOut) {
      showError("Request timed out. Please try again.");
      return;
    }

    if (error.name === "AbortError") return;

    console.error(error);
    showError(
      error instanceof WeatherError
        ? error.message
        : "Something went wrong. Please try again."
    );
  } finally {
    clearTimeout(timeoutId);

    if (state.request === request) {
      state.request = null;
      setLoading(false);
    }
  }
}

function announceWeatherSummary() {
  if (!state.location || !state.weather) return;

  const current = state.weather.current;
  const daily = state.weather.daily;
  const isDay = current.is_day !== 0;
  const condition = getWeatherCondition(current.weather_code, isDay);
  const place = state.location.country
    ? `${state.location.name}, ${state.location.country}`
    : state.location.name;
  const high =
    daily?.temperature_2m_max?.[0] ?? current.temperature_2m;
  const low = daily?.temperature_2m_min?.[0] ?? current.temperature_2m;

  announce(
    `${place}. ${condition.label}, ${formatTemp(current.temperature_2m)}. ` +
      `High ${formatTemp(high)}, low ${formatTemp(low)}.`
  );
}

function displayWeather(location, weatherData) {
  state.location = location;
  state.weather = weatherData;

  const current = weatherData.current;
  const daily = weatherData.daily;
  const hourly = weatherData.hourly;
  const isDay = current.is_day !== 0;
  const condition = getWeatherCondition(current.weather_code, isDay);
  const locationName = location.country || location.country_code;
  const hourIndex = getCurrentHourIndex(hourly, current.time);

  cityElement.textContent = locationName
    ? `${location.name}, ${locationName}`
    : location.name;
  conditionElement.textContent = condition.label;
  weatherIconElement.innerHTML = iconSvg(condition.icon, "weather-svg");
  temperatureElement.textContent = formatTemp(current.temperature_2m);
  feelsLikeElement.textContent = formatTemp(current.apparent_temperature);
  tempHighElement.textContent = formatTemp(
    daily?.temperature_2m_max?.[0] ?? current.temperature_2m
  );
  tempLowElement.textContent = formatTemp(
    daily?.temperature_2m_min?.[0] ?? current.temperature_2m
  );
  updatedElement.textContent = formatUpdatedTime(current.time);

  weatherCard.dataset.theme = condition.theme;
  weatherCard.dataset.day = isDay ? "day" : "night";

  hideResults();
  skeleton.hidden = true;
  emptyState.hidden = true;

  renderHourly(hourly, current.time);
  renderDaily(daily);
  renderDetails(weatherData, hourIndex);
  applyEffects(condition.theme, isDay);

  weatherCard.hidden = false;
  hourlySection.hidden = hourlyList.children.length === 0;
  dailySection.hidden = dailyList.children.length === 0;
  detailsSection.hidden = detailsGrid.children.length === 0;
}

function getCurrentHourIndex(hourly, currentTime) {
  if (!hourly?.time?.length) return 0;

  if (typeof currentTime === "string") {
    const key = currentTime.slice(0, 13);
    const index = hourly.time.findIndex((t) => t.slice(0, 13) === key);
    if (index >= 0) return index;
  }

  return 0;
}

function renderHourly(hourly, currentTime) {
  hourlyList.innerHTML = "";

  if (!hourly?.time?.length || !Array.isArray(hourly.temperature_2m)) {
    return;
  }

  const start = getCurrentHourIndex(hourly, currentTime);
  const maxCount = Math.min(24, hourly.time.length - start);
  const fragment = document.createDocumentFragment();

  for (let i = start; i < start + maxCount; i++) {
    const code = hourly.weather_code?.[i] ?? 0;
    const hourIsDay = !hourly.is_day || hourly.is_day[i] !== 0;
    const condition = getWeatherCondition(code, hourIsDay);
    const rain = Math.round(hourly.precipitation_probability?.[i] ?? 0);
    const label = i === start ? "Now" : formatHour(hourly.time[i]);
    const temp = formatTemp(hourly.temperature_2m[i]);

    const card = document.createElement("li");
    card.className = "hour-card";
    if (i === start) card.classList.add("is-now");
    card.style.setProperty("--delay", `${(i - start) * 28}ms`);
    card.setAttribute(
      "aria-label",
      `${label}: ${condition.label}, ${temp}${
        rain > 0 ? `, ${rain}% chance of precipitation` : ""
      }`
    );

    const time = document.createElement("span");
    time.className = "hour-time";
    time.textContent = label;

    const icon = document.createElement("span");
    icon.className = "hour-icon";
    icon.innerHTML = iconSvg(condition.icon);

    const tempEl = document.createElement("span");
    tempEl.className = "hour-temp";
    tempEl.textContent = temp;

    const rainEl = document.createElement("span");
    rainEl.className = "hour-rain";
    rainEl.textContent = rain > 0 ? `${rain}%` : "\u00a0";

    card.append(time, icon, tempEl, rainEl);
    fragment.appendChild(card);
  }

  hourlyList.appendChild(fragment);
}

function renderDaily(daily) {
  dailyList.innerHTML = "";

  if (!daily?.time?.length || !Array.isArray(daily.temperature_2m_max)) {
    return;
  }

  const count = Math.min(7, daily.time.length);
  const temps = [];

  for (let i = 0; i < count; i++) {
    temps.push(daily.temperature_2m_min[i], daily.temperature_2m_max[i]);
  }

  const weekMin = Math.min(...temps);
  const weekMax = Math.max(...temps);
  const span = Math.max(weekMax - weekMin, 1);
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const min = daily.temperature_2m_min[i];
    const max = daily.temperature_2m_max[i];
    const rain = Math.round(daily.precipitation_probability_max?.[i] ?? 0);
    const condition = getWeatherCondition(daily.weather_code?.[i] ?? 0, true);
    const dayLabel = formatDayLabel(daily.time[i], i);
    const minText = formatTemp(min);
    const maxText = formatTemp(max);

    const row = document.createElement("li");
    row.className = "day-row";
    row.style.setProperty("--delay", `${i * 45}ms`);
    row.setAttribute(
      "aria-label",
      `${dayLabel}: ${condition.label}, low ${minText}, high ${maxText}${
        rain > 0 ? `, ${rain}% chance of precipitation` : ""
      }`
    );

    const name = document.createElement("span");
    name.className = "day-name";
    name.textContent = dayLabel;

    const icon = document.createElement("span");
    icon.className = "day-icon";
    icon.innerHTML = iconSvg(condition.icon);

    const rainEl = document.createElement("span");
    rainEl.className = "day-rain";
    rainEl.textContent = rain > 0 ? `${rain}%` : "—";

    const minEl = document.createElement("span");
    minEl.className = "day-min";
    minEl.textContent = minText;

    const bar = document.createElement("span");
    bar.className = "day-bar";
    bar.setAttribute("aria-hidden", "true");
    const fill = document.createElement("span");
    const left = ((min - weekMin) / span) * 100;
    const width = Math.max(((max - min) / span) * 100, 8);
    fill.style.left = `${Math.min(left, 100)}%`;
    fill.style.width = `${Math.min(width, 100 - Math.min(left, 100))}%`;
    bar.appendChild(fill);

    const maxEl = document.createElement("span");
    maxEl.className = "day-max";
    maxEl.textContent = maxText;

    row.append(name, icon, rainEl, minEl, bar, maxEl);
    fragment.appendChild(row);
  }

  dailyList.appendChild(fragment);
}

function renderDetails(weatherData, hourIndex) {
  detailsGrid.innerHTML = "";

  const current = weatherData.current;
  const daily = weatherData.daily;
  const hourly = weatherData.hourly;
  const uvIndex = hourly?.uv_index?.[hourIndex] ?? daily?.uv_index_max?.[0];
  const dewPoint = hourly?.dew_point_2m?.[hourIndex];
  const visibility = hourly?.visibility?.[hourIndex];
  const rainNow = hourly?.precipitation_probability?.[hourIndex] ?? 0;
  const sunrise = daily?.sunrise?.[0];
  const sunset = daily?.sunset?.[0];

  const cards = [
    {
      icon: "thermometer",
      label: "Feels like",
      value: formatTemp(current.apparent_temperature),
      sub:
        current.apparent_temperature > current.temperature_2m
          ? "Warmer than actual"
          : current.apparent_temperature < current.temperature_2m
            ? "Cooler than actual"
            : "Same as actual"
    },
    {
      icon: "droplet",
      label: "Humidity",
      value: `${Math.round(current.relative_humidity_2m)}%`,
      sub:
        typeof dewPoint === "number"
          ? `Dew point ${formatTemp(dewPoint)}`
          : "Relative humidity"
    },
    {
      icon: "wind",
      label: "Wind",
      value: `${formatWind(current.wind_speed_10m)} ${getWindDirection(
        current.wind_direction_10m
      )}`,
      sub:
        typeof current.wind_gusts_10m === "number"
          ? `Gusts ${formatWind(current.wind_gusts_10m)}`
          : ""
    },
    {
      icon: "umbrella",
      label: "Precipitation",
      value: `${Math.round(rainNow)}%`,
      sub: `${formatPrecip(current.precipitation)} now`
    },
    {
      icon: "sun",
      label: "UV index",
      value: typeof uvIndex === "number" ? `${Math.round(uvIndex)}` : "—",
      sub: typeof uvIndex === "number" ? getUvLabel(uvIndex) : ""
    },
    {
      icon: "gauge",
      label: "Pressure",
      value: `${Math.round(current.pressure_msl)} hPa`,
      sub: `${Math.round(current.cloud_cover ?? 0)}% cloud cover`
    },
    {
      icon: "eye",
      label: "Visibility",
      value: formatVisibility(visibility),
      sub: "Current hour"
    },
    {
      icon: "sunrise",
      label: "Sunrise / Sunset",
      value: `${formatClock(sunrise)} / ${formatClock(sunset)}`,
      sub: "Local time"
    }
  ];

  const fragment = document.createDocumentFragment();

  cards.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "detail-card";
    card.style.setProperty("--delay", `${index * 35}ms`);

    const term = document.createElement("dt");
    term.className = "detail-term";

    const icon = document.createElement("span");
    icon.className = "detail-icon";
    icon.innerHTML = iconSvg(item.icon);

    const label = document.createElement("span");
    label.className = "detail-label";
    label.textContent = item.label;

    term.append(icon, label);

    const desc = document.createElement("dd");
    desc.className = "detail-desc";

    const value = document.createElement("span");
    value.className = "detail-value";
    value.textContent = item.value;

    const sub = document.createElement("span");
    sub.className = "detail-sub";
    sub.textContent = item.sub;

    desc.append(value, sub);
    card.append(term, desc);
    fragment.appendChild(card);
  });

  detailsGrid.appendChild(fragment);
}

function applyEffects(theme, isDay) {
  let effect = theme;

  if (theme === "clear") {
    effect = isDay ? "clear-day" : "clear-night";
  } else if (theme === "drizzle") {
    effect = "rain";
  }

  document.body.dataset.effect = effect;

  let mode = "none";
  if (effect === "snow") mode = "snow";
  if (effect === "rain" || effect === "storm") mode = "rain";
  fxPrecipitation.dataset.mode = mode;
}

function formatTemp(celsius) {
  if (typeof celsius !== "number" || Number.isNaN(celsius)) return "--°";
  const value = state.unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°`;
}

function formatWind(kmh) {
  if (typeof kmh !== "number" || Number.isNaN(kmh)) return "--";
  if (state.unit === "F") {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

function formatPrecip(mm) {
  if (typeof mm !== "number" || Number.isNaN(mm)) return "0 mm";
  return `${mm.toFixed(1)} mm`;
}

function formatVisibility(meters) {
  if (typeof meters !== "number" || Number.isNaN(meters)) return "—";
  const km = meters / 1000;
  if (km >= 20) return "20+ km";
  return `${km.toFixed(1)} km`;
}

function formatClock(iso) {
  if (typeof iso !== "string" || iso.length < 16) return "--:--";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso.slice(11, 16);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatHour(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "numeric" });
}

function formatDayLabel(dateString, index) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";

  const date = new Date(`${dateString}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString([], { weekday: "short" });
}

function getWindDirection(degrees) {
  if (typeof degrees !== "number" || Number.isNaN(degrees)) return "";
  const index = Math.round(degrees / 22.5) % 16;
  return WIND_DIRECTIONS[index];
}

function getUvLabel(value) {
  if (value < 3) return "Low";
  if (value < 6) return "Moderate";
  if (value < 8) return "High";
  if (value < 11) return "Very high";
  return "Extreme";
}

function formatUpdatedTime(isoTime) {
  if (typeof isoTime === "string" && isoTime.length >= 16) {
    return `Updated at ${isoTime.slice(11, 16)} local time`;
  }

  return `Updated at ${new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  })}`;
}

function getWeatherCondition(code, isDay = true) {
  const condition = WEATHER_CONDITIONS[code];

  if (!condition) {
    return { label: "Unknown", icon: "cloud", theme: "cloudy" };
  }

  return {
    label: condition.label,
    theme: condition.theme,
    icon: !isDay && condition.nightIcon ? condition.nightIcon : condition.icon
  };
}
