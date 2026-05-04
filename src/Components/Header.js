import { useState } from "react";
import styles from "./Header.module.css";
import { getCoordinates, getCurrentWeather } from "../services/api";
import { capitalizeFirstLetter } from "../utils/string";

function Header() {
  const [location, setLocation] = useState("");
  const [displayLocation, setDisplayLocation] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!location.trim()) {
      alert("Please enter a valid location");
      return;
    }

    setWeatherData(null);
    setError(null);
    setDisplayLocation("");

    try {
      const { lat, lon } = await getCoordinates(location);
      const data = await getCurrentWeather(lat, lon);
      setWeatherData(data);
      setDisplayLocation(location);
      setLocation("");
    } catch (err) {
      console.error("Error:", err);
      setError("Could not fetch weather data. Please try again.");
    }
  };

  const renderWeatherSlide = (key) => (
    <div key={key} className={styles.weather_slide}>
      <div>
        <strong>{capitalizeFirstLetter(displayLocation)}</strong> -{" "}
        {capitalizeFirstLetter(weatherData.weather[0].description)}
      </div>
      <div>Temperature: {Math.round(weatherData.main.temp)}°C</div>
      <div>Feels like: {Math.round(weatherData.main.feels_like)}°C</div>
      <div>Humidity: {weatherData.main.humidity}%</div>
      <div>Wind Speed: {weatherData.wind.speed} m/s</div>
    </div>
  );

  return (
    <div className={styles.headerContainer}>
      <p className={styles.nimbusLogo}>NimbusNow</p>
      <form className={styles.searchBox} onSubmit={handleSearch}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Check current weather across Singapore"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button type="submit" className={styles.searchButton}>
          GET
        </button>
      </form>
      {error ? (
        <p className={styles.error}>{error}</p>
      ) : weatherData ? (
        <div className={styles.weatherDataCarousel}>
          {[0, 1].map(renderWeatherSlide)}
        </div>
      ) : null}
    </div>
  );
}

export default Header;
