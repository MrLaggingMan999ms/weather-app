"use client";
import React, { useEffect, useState } from "react";
import { useGlobalContext } from "@/app/context/globalContext";
import {
  clearSky,
  cloudy,
  drizzleIcon,
  navigation,
  rain,
  snow,
} from "@/app/utils/Icons";
import { kelvinToCelsius, kelvinToFahrenheit } from "@/app/utils/misc";
import moment from "moment";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

function Temperature() {
  const { forecast } = useGlobalContext();

  const [localTime, setLocalTime] = useState<string>("");
  const [currentDay, setCurrentDay] = useState<string>("");
  const [tempUnit, setTempUnit] = useState<"C" | "F">("C");
  const [timeFormat, setTimeFormat] = useState<24 | 12>(24);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedTemp = localStorage.getItem("tempUnit");
    const savedTime = localStorage.getItem("timeFormat");
    if (savedTemp === "F" || savedTemp === "C") setTempUnit(savedTemp);
    if (savedTime === "12" || savedTime === "24")
      setTimeFormat(Number(savedTime) as 24 | 12);
  }, []);

  useEffect(() => {
    if (!forecast) return;

    const interval = setInterval(() => {
      const localMoment = moment().utcOffset(forecast.timezone / 60);
      const format = timeFormat === 24 ? "HH:mm:ss" : "hh:mm:ss A";
      const formatedTime = localMoment.format(format);
      const day = localMoment.format("dddd");

      setLocalTime(formatedTime);
      setCurrentDay(day);
    }, 1000);

    return () => clearInterval(interval);
  }, [forecast, timeFormat]);

  if (!forecast || !forecast?.weather) {
    return <div>Loading...</div>;
  }

  const { main, timezone, name, weather, sys } = forecast;

  const convertTemp = (k: number) =>
    tempUnit === "C" ? kelvinToCelsius(k) : kelvinToFahrenheit(k);

  const temp = convertTemp(main?.temp);
  const minTemp = convertTemp(main?.temp_min);
  const maxTemp = convertTemp(main?.temp_max);
  const { main: weatherMain, description } = weather[0];

  const toggleTempUnit = () => {
    const next = tempUnit === "C" ? "F" : "C";
    setTempUnit(next);
    localStorage.setItem("tempUnit", next);
  };

  const toggleTimeFormat = () => {
    const next = timeFormat === 24 ? 12 : 24;
    setTimeFormat(next);
    localStorage.setItem("timeFormat", String(next));
  };

  const getIcon = () => {
    switch (weatherMain) {
      case "Drizzle":
        return drizzleIcon;
      case "Rain":
        return rain;
      case "Snow":
        return snow;
      case "Clear":
        return clearSky;
      case "Clouds":
        return cloudy;
      default:
        return clearSky;
    }
  };

  return (
    <TooltipProvider>
      <div
        className="pt-6 pb-5 px-4 border rounded-lg flex flex-col 
          justify-between dark:bg-dark-grey shadow-sm dark:shadow-none"
      >
        <div className="flex justify-between items-center">
          <span className="font-medium">{currentDay}</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <span
                onClick={toggleTimeFormat}
                className="font-medium cursor-pointer hover:underline"
              >
                {localTime}
              </span>
            </TooltipTrigger>
            <TooltipContent side="top">
              <span>Switch to {timeFormat === 24 ? "12-hour" : "24-hour"}</span>
            </TooltipContent>
          </Tooltip>
        </div>
        <p className="pt-2 font-bold flex gap-1">
          <span>
            {name}, {sys?.country}
          </span>
          <span>{navigation}</span>
        </p>
        <div className="py-10 text-9xl font-bold self-center overflow-hidden">
          <Tooltip>
            <TooltipTrigger asChild>
              <span
                onClick={toggleTempUnit}
                className="cursor-pointer hover:opacity-80 transition-opacity text-6xl sm:text-7xl md:text-8xl lg:text-9xl whitespace-nowrap"
              >
                {temp}°{tempUnit}
              </span>
            </TooltipTrigger>
            <TooltipContent side="top">
              <span>Switch to °{tempUnit === "C" ? "F" : "C"}</span>
            </TooltipContent>
          </Tooltip>
        </div>

        <div>
          <div>
            <span>{getIcon()}</span>
            <p className="pt-2 capitalize text-lg font-medium">{description}</p>
          </div>
          <p className="flex items-center gap-2">
            <span>
              Low: {minTemp}°{tempUnit}
            </span>
            <span>
              High: {maxTemp}°{tempUnit}
            </span>
          </p>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default Temperature;
