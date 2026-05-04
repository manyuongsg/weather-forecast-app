import { useEffect, useState } from "react";
import styles from "./FourDayForecastNew.module.css";
import WeatherIcon from "./WeatherIcon";
import { getFourDayForecast } from "../services/api";

const FourDayForecastNew = () => {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getFourDayForecast()
      .then((forecasts) => {
        if (!cancelled) setForecastData(forecasts);
      })
      .catch((err) => {
        console.error("Error fetching four-day forecast:", err);
        if (!cancelled) setError("Could not fetch four-day forecast. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className={styles.forecastContainer}>
      <div className={styles.forecastRow}>
        {forecastData.map((forecast) => (
          <div key={forecast.day} className={styles.forecastItem}>
            <p>
              <WeatherIcon
                forecastText={forecast.forecast.text}
                width={160}
                height={160}
              />
            </p>
            <strong className={styles.spanColorPink}>{forecast.day} </strong>
            <p className={styles.temperaturePosition}>
              {forecast.temperature.high}°C
            </p>
            <p className={styles.temperaturePosition}>
              {forecast.temperature.low}°C
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FourDayForecastNew;
