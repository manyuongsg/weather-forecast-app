import { useEffect, useState } from "react";
import styles from "./WeatherData.module.css";
import { fetchRandomQuoteForWeather } from "./RandomQuotes";
import { getCurrentWeather } from "../services/api";
import { capitalizeFirstLetter } from "../utils/string";

const WeatherData = ({ lon, lat, location }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!lon || !lat) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    getCurrentWeather(lat, lon)
      .then((data) => {
        if (!cancelled) setWeatherData(data);
      })
      .catch((err) => {
        console.error("Error fetching weather data:", err);
        if (!cancelled) setError("Could not fetch weather data. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lon, lat]);

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!weatherData) return null;

  const randomQuote = fetchRandomQuoteForWeather(weatherData);

  return (
    <div className={styles.container}>
      <h3>Weather in {capitalizeFirstLetter(location)}</h3>
      <h3>{randomQuote}</h3>
      <p>Weather: {weatherData.weather[0].description}</p>
      <p>Temperature: {Math.round(weatherData.main.temp)}°C</p>
      <p>Feels like: {Math.round(weatherData.main.feels_like)}°C</p>
      <p>Humidity: {weatherData.main.humidity}%</p>
      <p>Visibility: {weatherData.visibility / 1000}km</p>
      <p>Wind Speed: {weatherData.wind.speed} m/s</p>
      <p>Rainfall in last hour: {weatherData.rain ? weatherData.rain["1h"] : 0} mm</p>
      <p>Cloudiness: {weatherData.clouds.all}%</p>
      <p>Pressure: {weatherData.main.pressure} hPa</p>
    </div>
  );
};

export default WeatherData;
