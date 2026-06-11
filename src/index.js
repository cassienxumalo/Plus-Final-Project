function refreshWeather(response) {
  let temperatureElement = document.querySelector("#temperature");
  let cityElement = document.querySelector("#city");
  let descriptionElement = document.querySelector("#description");
  let humidityElement = document.querySelector("#humidity");
  let windSpeedElement = document.querySelector("#wind-speed");
  let timeElement = document.querySelector("#time");
  let iconElement = document.querySelector("#icon");

  let temperature = response.data.temperature.current;
  let date = new Date(response.data.time * 1000);

  cityElement.innerHTML = response.data.city;

  timeElement.innerHTML = formatDate(date);

  descriptionElement.innerHTML =
    response.data.condition.description;

  humidityElement.innerHTML =
    `${response.data.temperature.humidity}%`;

  windSpeedElement.innerHTML =
    `${Math.round(response.data.wind.speed)} km/h`;

  temperatureElement.innerHTML =
    Math.round(temperature);

  iconElement.innerHTML = `
    <img 
      src="${response.data.condition.icon_url}" 
      class="weather-app-icon"
    />
  `;

  changeBackground(response.data.condition.description);
}

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let day = days[date.getDay()];

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  return `${day} ${hours}:${minutes}`;
}

function searchCity(city) {
  let apiKey = "YOUR_API_KEY";

  let apiUrl =
    `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;

  axios.get(apiUrl).then(refreshWeather);
}

function handleSearchSubmit(event) {
  event.preventDefault();

  let searchInput =
    document.querySelector("#search-form-input");

  searchCity(searchInput.value);
}

function changeBackground(condition) {
  let body = document.querySelector("body");

  condition = condition.toLowerCase();

  if (condition.includes("cloud")) {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1534088568595-a066f410bcda')";
  } else if (condition.includes("rain")) {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0')";
  } else if (condition.includes("clear")) {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')";
  } else {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31')";
  }

  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  body.style.backgroundRepeat = "no-repeat";
  body.style.backgroundAttachment = "fixed";
}

let searchFormElement =
  document.querySelector("#search-form");

searchFormElement.addEventListener(
  "submit",
  handleSearchSubmit
);

searchCity("Johannesburg");
function displayForecast () {
    let forecastElement = document.querySelector ("#forecast");
    forecast.innerHTML = 
<div class = "weather-forcast-day">
                <div class="weather-forecast-date">Tue</div>
            
            <div class="weather-forecast-icon"> ☀️ </div>
                <div class="weather-forecast-temperatures"> 
            <div class="weather-forecast-temperature"> <strong>15°</strong>
                <div class="weather-forecast-temperature"> 9°</div>
                </div>
                </div>
                
}
displayForecast()