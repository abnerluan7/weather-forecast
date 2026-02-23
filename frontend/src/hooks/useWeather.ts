import { useState, useCallback } from "react";
import type { WeatherData } from "../types/weather";
import { fetchWeather } from "../services/weatherApi";
import { DEFAULT_ERROR_MESSAGE } from "../config/constants";

interface UseWeatherReturn {
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  searchCity: (city: string) => void;
}

export function useWeather(): UseWeatherReturn {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchCity = useCallback(async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : DEFAULT_ERROR_MESSAGE);
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { weatherData, isLoading, error, searchCity };
}
