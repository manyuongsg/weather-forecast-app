import { useEffect, useState } from "react";
import styles from "./NextDayForecastNew.module.css";
import { get24HourForecast } from "../services/api";

const NextDayForecastNew = () => {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    get24HourForecast()
      .then((record) => {
        if (!cancelled) setForecastData(record.general);
      })
      .catch((err) => {
        console.error("Error fetching hourly forecast:", err);
        if (!cancelled) setError("Could not fetch hourly forecast. Please try again.");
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
    <div className={styles.forecastItem}>
      <p>
        <span className={styles.spanColorPink}> {`{ 24hr Forecast } `}</span>
        <span className={styles.spanColorWhite}>{forecastData.forecast.text}</span>
        <span className={styles.spanColorPink}>{` { high } `}</span>
        <span className={styles.spanColorWhite}>
          {forecastData.temperature.high}°C
        </span>
        <span className={styles.spanColorPink}>{` { low } `}</span>
        <span className={styles.spanColorWhite}>
          {forecastData.temperature.low}°C
        </span>
      </p>
    </div>
  );
};

export default NextDayForecastNew;
