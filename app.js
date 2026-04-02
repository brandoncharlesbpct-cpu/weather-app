const API_KEY = "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

let tempData = null;

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherResult = document.getElementById("weather-result");
const errorMsg = document.getElementById("error-msg");
const forecastContainer = document.getElementById("forecast-container");

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
  weatherResult.classList.add("hidden");
}

function hideError() {
  errorMsg.classList.add("hidden");
}

async function getWeather(city) {
  hideError();

  const response = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=imperial`
  );
  const data = await response.json();
  console.log(data);

  document.getElementById("city-name").textContent =
    `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent =
    `${Math.round(data.main.temp)}°F`;
  document.getElementById("description").textContent =
    data.weather[0].description;
  document.getElementById("weather-icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  document.getElementById("humidity").textContent =
    `${data.main.humidity}%`;
  document.getElementById("wind").textContent =
    `${Math.round(data.wind.speed)} mph`;
  document.getElementById("feels-like").textContent =
    `${Math.round(data.main.feels_like)}°F`;

  weatherResult.classList.remove("hidden");

  getForecast(city);
}

async function getForecast(city) {
  console.log("testing123");

  const response = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=imperial`
  );
  const d = await response.json();

  forecastContainer.replaceChildren();

  const dailyForecasts = d.list.filter((item, index) => index % 8 === 0).slice(0, 5);

  dailyForecasts.forEach((item) => {
    const x = Math.round(item.main.temp);
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
    const icon = item.weather[0].icon;

    const card = document.createElement("div");
    card.className = "forecast-day";

    const dateEl = document.createElement("p");
    dateEl.className = "forecast-date";
    dateEl.textContent = dayName;

    const img = document.createElement("img");
    img.src = `https://openweathermap.org/img/wn/${icon}.png`;
    img.alt = "forecast";

    const tempEl = document.createElement("p");
    tempEl.className = "forecast-temp";
    tempEl.textContent = `${x}°F`;

    const descEl = document.createElement("p");
    descEl.className = "forecast-desc";
    descEl.textContent = item.weather[0].description;

    card.append(dateEl, img, tempEl, descEl);
    forecastContainer.appendChild(card);
  });

  document.getElementById("forecast-section").classList.remove("hidden");
}

searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather(cityInput.value);
  }
});
