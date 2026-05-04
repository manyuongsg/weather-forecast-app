import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./PersonalisedInfo.module.css";
import { ResponsesContext } from "../Context/ResponsesContext";
import { fetchRandomQuoteForWeather } from "./RandomQuotes";
import { getCoordinates, getCurrentWeather } from "../services/api";
import { capitalizeFirstLetter } from "../utils/string";
import { useSkyTheme } from "../hooks/useSkyTheme";
import Clock from "./Clock";
import WeatherIcon from "./WeatherIcon";
import NextDayForecastNew from "./NextDayForecastNew";
import FourDayForecastNew from "./FourDayForecastNew";

const fetchWeatherFor = async (location) => {
  const { lat, lon } = await getCoordinates(location);
  return getCurrentWeather(lat, lon);
};

const LocationCard = ({ label, location, weather, error }) => {
  if (error) {
    return (
      <div className={styles.card}>
        <div className={styles.cardLabel}>{label}</div>
        <div className={styles.cardLocation}>
          {capitalizeFirstLetter(location)}
        </div>
        <p className={styles.cardError}>{error}</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className={styles.card}>
        <div className={styles.cardLabel}>{label}</div>
        <div className={styles.cardLocation}>
          {capitalizeFirstLetter(location)}
        </div>
        <p className={styles.cardLoading}>Loading…</p>
      </div>
    );
  }

  const { weather: w, main, wind } = weather;
  const description = w[0].description;

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <div className={styles.cardLabel}>{label}</div>
          <div className={styles.cardLocation}>
            {capitalizeFirstLetter(location)}
          </div>
        </div>
        <WeatherIcon forecastText={description} width={96} height={96} />
      </div>

      <div className={styles.cardTemp}>
        <span className={styles.tempValue}>{Math.round(main.temp)}</span>
        <span className={styles.tempUnit}>°C</span>
      </div>
      <div className={styles.cardCondition}>
        {capitalizeFirstLetter(description)}
      </div>

      <div className={styles.cardStats}>
        <div>
          <span className={styles.statLabel}>Feels</span>
          <span className={styles.statValue}>
            {Math.round(main.feels_like)}°
          </span>
        </div>
        <div>
          <span className={styles.statLabel}>Humidity</span>
          <span className={styles.statValue}>{main.humidity}%</span>
        </div>
        <div>
          <span className={styles.statLabel}>Wind</span>
          <span className={styles.statValue}>{wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );
};

function PersonalisedInfo() {
  const { usersData } = useContext(ResponsesContext);
  const navigate = useNavigate();
  const sky = useSkyTheme();

  const latestUser = usersData.length ? usersData[usersData.length - 1] : null;

  const [loading, setLoading] = useState(false);
  const [homeWeather, setHomeWeather] = useState(null);
  const [workWeather, setWorkWeather] = useState(null);
  const [homeError, setHomeError] = useState(null);
  const [workError, setWorkError] = useState(null);
  const [showFourDayForecast, setShowFourDayForecast] = useState(false);

  useEffect(() => {
    if (!latestUser) return;
    let cancelled = false;
    setLoading(true);
    setHomeWeather(null);
    setWorkWeather(null);
    setHomeError(null);
    setWorkError(null);

    Promise.allSettled([
      fetchWeatherFor(latestUser.homeLocation),
      fetchWeatherFor(latestUser.workLocation),
    ]).then(([home, work]) => {
      if (cancelled) return;
      if (home.status === "fulfilled") setHomeWeather(home.value);
      else setHomeError(home.reason?.message || "Unknown error");
      if (work.status === "fulfilled") setWorkWeather(work.value);
      else setWorkError(work.reason?.message || "Unknown error");
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [latestUser]);

  const randomQuote = useMemo(
    () => (homeWeather ? fetchRandomQuoteForWeather(homeWeather) : ""),
    [homeWeather]
  );

  const handleLogout = () => {
    sessionStorage.removeItem("userData");
    navigate("/");
  };

  if (!latestUser) {
    return (
      <div className={styles.shell}>
        <p>No users added yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <header className={styles.greeting}>
        <div>
          <span className="skyChip">{sky.label}</span>
          <h1 className={styles.greetingTitle}>
            {sky.greeting},{" "}
            <span className={styles.greetingName}>
              {capitalizeFirstLetter(latestUser.name)}
            </span>
            .
          </h1>
          {randomQuote && <p className={styles.quote}>“{randomQuote}”</p>}
        </div>
        <div className={styles.clock}>
          <Clock />
        </div>
      </header>

      <section className={styles.cardGrid} aria-label="Your places">
        <LocationCard
          label="Home"
          location={latestUser.homeLocation}
          weather={homeWeather}
          error={!loading && homeError}
        />
        <LocationCard
          label="Work"
          location={latestUser.workLocation}
          weather={workWeather}
          error={!loading && workError}
        />
      </section>

      {latestUser.plannedActivity === "yes" && (
        <section className={styles.activity}>
          <span className={styles.activityLabel}>Today’s plan</span>
          <p>
            {latestUser.activityDetails}{" "}
            <span className={styles.activityAt}>at</span>{" "}
            {capitalizeFirstLetter(latestUser.activityLocation)}
          </p>
        </section>
      )}

      <section className={styles.forecastStrip}>
        <NextDayForecastNew />
      </section>

      <section className={styles.fourDay}>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setShowFourDayForecast((p) => !p)}
        >
          {showFourDayForecast ? "Hide 4-day outlook" : "Show 4-day outlook"}
        </button>
        {showFourDayForecast && (
          <div className={styles.fourDayBody}>
            <FourDayForecastNew />
          </div>
        )}
      </section>

      <footer className={styles.footer}>
        <button className={styles.logoutButton} onClick={handleLogout}>
          Log out
        </button>
      </footer>
    </div>
  );
}

export default PersonalisedInfo;
