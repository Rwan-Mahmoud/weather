const API_KEY = "6847a0cd5d93477d9a0151421251011";
const API_URL = "https://api.weatherapi.com/v1/forecast.json";

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const weatherRow = document.getElementById("weatherRow");

const daysEnglish = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Fetch Weather
async function fetchWeather(city) {
  weatherRow.innerHTML = `<div class="col-12"><p class="loading">Loading weather for ${city}...</p></div>`;

  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&days=3&aqi=no&alerts=no`);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error.message);
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherRow.innerHTML = `<div class="col-12"><p class="error">Error: ${error.message}</p></div>`;
  }
}

// Display Weather
function displayWeather(data) {
  const cards = data.forecast.forecastday.map((day, index) => {
    const date = new Date(day.date);
    const dayName = daysEnglish[date.getDay()];
    
    // Today / Tomorrow / Just the day name
    let title;
    if (index === 0) title = "Today";
    else if (index === 1) title = "Tomorrow";
    else title = dayName; // مثل: Wednesday

    return `
      <div class="col-lg-4 mb-4">
        <div class="weather-card text-center">
          <div class="d-flex justify-content-between align-items-center mb-3">
           
            <p class="date">${dayName}<br>${formatDate(day.date)}</p>
          </div>
          <h3 class="city">${data.location.name}</h3>
          <div class="temp">${day.day.avgtemp_c}°C</div>
          <div class="icon my-3">
            <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
          </div>
          <p class="condition">${day.day.condition.text}</p>
        </div>
      </div>
    `;
  }).join("");

  weatherRow.innerHTML = `<div class="row">${cards}</div>`;
}

// Format Date: 10 November
function formatDate(dateStr) {
  const date = new Date(dateStr);
  const options = { day: "numeric", month: "long" };
  return date.toLocaleDateString("en-GB", options); // 10 November
}

// Search Form
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

// Load Default: Cairo
window.addEventListener("DOMContentLoaded", () => {
  fetchWeather("Cairo");
});