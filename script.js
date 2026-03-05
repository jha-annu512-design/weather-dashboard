const apiKey = 'ad47cca7b2509c592f9af2e4c8b1ef40' ; // Replace this with your real key
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        // This is the Fetch API calling the weather server
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod === "404") {
            weatherResult.innerHTML = `<p>City not found. Try again.</p>`;
        } else {
            displayWeather(data);
        }
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

function displayWeather(data) {
    // Injecting the live data into your HTML
    weatherResult.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p class="temp">${Math.round(data.main.temp)}°C</p>
        <p class="desc">${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
    `;
}