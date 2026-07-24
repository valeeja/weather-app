async function getWeather() {

    // Get city name
    let city = document.getElementById("city").value.trim();

    // Check empty input
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    let apiKey = "a682468946854ef7b7291154262407";

    try {

        // Fetch weather data
        let res = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
        );

        let weather = await res.json();

        // Invalid city
        if (weather.error) {

            document.getElementById("weather").innerHTML =
                "<h3>City not found.</h3>";

            return;
        }

        // Show weather details
        let output = `

        <h2>${weather.location.name}</h2>

        <img src="${weather.current.condition.icon}" alt="Weather Icon">

        <p><strong>Temperature:</strong> ${weather.current.temp_c} °C</p>

        <p><strong>Condition:</strong> ${weather.current.condition.text}</p>

        <p><strong>Humidity:</strong> ${weather.current.humidity}%</p>

        <p><strong>Wind Speed:</strong> ${weather.current.wind_kph} km/h</p>

        `;

        document.getElementById("weather").innerHTML = output;

    }

    catch (error) {

        document.getElementById("weather").innerHTML =
            "<h3>Unable to fetch weather.</h3>";

    }

}

// Search when Enter key is pressed

document.getElementById("city").addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        getWeather();

    }

});