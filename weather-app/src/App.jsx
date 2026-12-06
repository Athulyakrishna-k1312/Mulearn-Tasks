import { useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);
    setForecast([]);

    try {
      // Get current weather
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      );

      if (!weatherResponse.ok) {
        throw new Error(
          weatherResponse.status === 404
            ? "City not found. Please try another city."
            : "Unable to fetch weather. Check your API key."
        );
      }

      const weatherData = await weatherResponse.json();
      setWeather(weatherData);

      // Get 5-day forecast
      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      );

      if (!forecastResponse.ok) {
        throw new Error("Unable to fetch forecast.");
      }

      const forecastData = await forecastResponse.json();

      // Select one forecast entry per day (around noon)
      const dailyForecast = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="weather-container">
        <h1>Weatherly ☀️</h1>
        <p className="subtitle">Discover the weather in your city</p>

        <form className="search-box" onSubmit={searchWeather}>
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {weather && (
          <>
            <div className="weather-card">
              <h2>
                {weather.name}, {weather.sys.country}
              </h2>

              <div className="weather-icon">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                />
              </div>

              <h1 className="temperature">
                {Math.round(weather.main.temp)}°C
              </h1>

              <p className="condition">
                {weather.weather[0].description}
              </p>

              <div className="weather-details">
                <div>
                  <span>💧</span>
                  <p>Humidity</p>
                  <h3>{weather.main.humidity}%</h3>
                </div>

                <div>
                  <span>💨</span>
                  <p>Wind Speed</p>
                  <h3>{weather.wind.speed} m/s</h3>
                </div>

                <div>
                  <span>🌡️</span>
                  <p>Feels Like</p>
                  <h3>{Math.round(weather.main.feels_like)}°C</h3>
                </div>
              </div>
            </div>

            <h2 className="forecast-title">5-Day Forecast</h2>

            <div className="forecast">
              {forecast.map((day) => (
                <div className="forecast-item" key={day.dt}>
                  <p>
                    {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </p>

                  <img
                    src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                    alt={day.weather[0].description}
                  />

                  <h3>{Math.round(day.main.temp)}°C</h3>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;