import { WEATHER_ENDPOINT } from "../config/constants";
import type { WeatherData } from "../types/weather";

interface ApiErrorResponse {
  error?: string;
}

export async function fetchWeather(city: string): Promise<WeatherData> {
  const response = await fetch(
    `${WEATHER_ENDPOINT}?city=${encodeURIComponent(city)}`
  );
  const data: WeatherData | ApiErrorResponse = await response.json();

  if (!response.ok) {
    throw new Error(
      (data as ApiErrorResponse).error || "Failed to fetch weather data"
    );
  }

  return data as WeatherData;
}
