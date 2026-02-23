export const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export const WEATHER_ENDPOINT = `${API_BASE_URL}/api/weather`;

export const PLACEHOLDER_MESSAGE =
  "Search for a city to see the weather forecast";
export const LOADING_MESSAGE = "Loading weather data...";
export const DEFAULT_ERROR_MESSAGE = "An unexpected error occurred";
