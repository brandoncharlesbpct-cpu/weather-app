const API_KEY = process.env.WEATHER_API_KEY || "YOUR_API_KEY";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherResult = document.getElementById("weather-result");
const errorMsg = document.getElementById("error-msg");

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
  weatherResult.classList.add("hidden");
}

function hideError() {
  errorMsg.classList.add("hidden");
}

async function getWeather(city) {
  if (!city.trim()) {
    showError("Please enter a city name.");
    return;
  }

  hideError();

  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=imperial`
    );

    if (!response.ok) {
      if (response.status === 404) {
        showError("City not found. Please check the spelling and try again.");
      } else if (response.status === 401) {
        showError("API key error. Please check your configuration.");
      } else {
        showError("Something went wrong. Please try again later.");
      }
      return;
    }

    const data = await response.json();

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
  } catch (error) {
    showError("Network error. Please check your connection and try again.");
  }
}

searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather(cityInput.value);
  }
});
