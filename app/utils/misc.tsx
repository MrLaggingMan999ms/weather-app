import { clearSky, cloudy, drizzleIcon, rain, snow } from "./Icons";
import type { ReactNode } from "react";

export const kelvinToCelsius = (kelvin: number) => {
  return Math.round(kelvin - 273.15);
};

export const kelvinToFahrenheit = (kelvin: number) => {
  return Math.round((kelvin - 273.15) * (9 / 5) + 32);
};

// timezone is shift from UTC in seconds (from OWM API)
export const unixToTime = (unix: number, timezone: number) => {
  const d = new Date((unix + timezone) * 1000);
  const h = d.getUTCHours().toString().padStart(2, "0");
  const m = d.getUTCMinutes().toString().padStart(2, "0");
  return `${h}:${m}`;
};

export const unixToDay = (unix: number) => {
  const d = new Date(unix * 1000);
  return d.toLocaleDateString("en-US", { weekday: "short" });
};

export const formatNumber = (num: number) => {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
  return num;
};

// OWM AQI: 1-5
const aqiLabels = ["", "excellent", "good", "satisfactory", "fair", "moderate", "poor", "very poor"];

export const getAQIText = (aqi: number) => aqiLabels[aqi] ?? "unknown";

export const getWeatherIcon = (weatherMain: string): ReactNode => {
  switch (weatherMain) {
    case "Drizzle": return drizzleIcon;
    case "Rain": return rain;
    case "Snow": return snow;
    case "Clear": return clearSky;
    case "Clouds": return cloudy;
    default: return clearSky;
  }
};
