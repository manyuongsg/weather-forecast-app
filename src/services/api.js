import axios from "axios";

const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const OPENWEATHER_URL = "https://api.openweathermap.org/data/2.5/weat her";
const AIR_POLLUTION_URL = "https://api.openweathermap.org/data/2.5/air_pollution";
const SG_24H_FORECAST_URL =
  "https://api-open.data.gov.sg/v2/real-time/api/twenty-four-hr-forecast";
const SG_4DAY_FORECAST_URL =
  "https://api-open.data.gov.sg/v2/real-time/api/four-day-outlook";

export const getCoordinates = async (location) => {
  const { data } = await axios.get(NOMINATIM_URL, {
    params: { q: location, countrycodes: "SG", format: "json", limit: 1 },
  });
  if (!data.length) {
    throw new Error(`Could not find coordinates for "${location}".`);
  }
  const { lat, lon } = data[0];
  return { lat, lon };
};

export const getCurrentWeather = async (lat, lon) => {
  if (!WEATHER_API_KEY) {
    throw new Error(
      "Missing REACT_APP_WEATHER_API_KEY. Add it to weather-app/.env and restart `npm start`."
    );
  }
  const { data } = await axios.get(OPENWEATHER_URL, {
    params: { lat, lon, appid: WEATHER_API_KEY, units: "metric" },
  });
  return data;
};

export const getAirQuality = async (lat, lon) => {
  const { data } = await axios.get(AIR_POLLUTION_URL, {
    params: { lat, lon, appid: WEATHER_API_KEY },
  });
  return data;
};

export const get24HourForecast = async () => {
  const { data } = await axios.get(SG_24H_FORECAST_URL);
  return data.data.records[0];
};

export const getFourDayForecast = async () => {
  const { data } = await axios.get(SG_4DAY_FORECAST_URL);
  return data.data.records[0].forecasts;
};
