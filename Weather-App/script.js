let city = "delhi";
const cityTemp = document.querySelector("#temp");
const cityName = document.querySelector("#city");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind");
const input = document.querySelector("input");
const searchBtn = document.querySelector("#searchbtn");
const weatherIcon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");
const error = document.querySelector(".error");

const apiKey = "d6281dd2b60ff2f3e5aeafc6c04d11be";

async function checkWeather(city) {
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(weatherUrl);
  if (!response.ok) {
    error.style.display = "block";
    weather.style.display = "none";

    return false;
  }
  const data = await response.json();
  console.log(data.weather[0].main);

  cityName.textContent = data.name;
  cityTemp.textContent = Math.round(data.main.temp) + "°C";
  humidity.textContent = data.main.humidity + "%";
  windSpeed.textContent = data.wind.speed + "m/s";

  switch (data.weather[0].main) {
    case "Clouds":
      weatherIcon.src = "./images/clouds.png";
      break;
    case "Rain":
      weatherIcon.src = "./images/rain.png";
      break;
    case "Snow":
      weatherIcon.src = "./images/snow.png";
      break;
    case "Drizzle":
      weatherIcon.src = "./images/drizzle.png";
      break;
    case "Mist":
      weatherIcon.src = "./images/mist.png";
      break;

    default:
      weatherIcon.src = "./images/clear.png";
      break;
  }
  return true;
}

async function handleSearch() {
  const city = input.value.trim();
  if (!city) {
    alert("enter city name");
    return;
  }
  const success = await checkWeather(city);
  if (success) {
    weather.style.display = "block";
    error.style.display = "none";
    input.value = "";
  }
}

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});
searchBtn.addEventListener("click", () => {
  handleSearch();
});
checkWeather(city);
