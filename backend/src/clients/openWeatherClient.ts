import { config } from "../config/environment";
import type {
  OpenWeatherCurrentResponse,
  OpenWeatherForecastResponse,
  OpenWeatherErrorResponse,
} from "../types/openWeather";

export class OpenWeatherClientError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "OpenWeatherClientError";
  }
}

export async function fetchCurrentWeather(
  city: string
): Promise<OpenWeatherCurrentResponse> {
  const url = `${config.openWeatherBaseUrl}/weather?q=${encodeURIComponent(city)}&appid=${config.openWeatherApiKey}&units=imperial`;
  const response = await fetch(url);

  if (!response.ok) {
    const errorBody = (await response.json()) as OpenWeatherErrorResponse;
    throw new OpenWeatherClientError(
      errorBody.message || "City not found",
      response.status
    );
  }

  return (await response.json()) as OpenWeatherCurrentResponse;
}

export async function fetchForecast(
  city: string
): Promise<OpenWeatherForecastResponse> {
  const url = `${config.openWeatherBaseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${config.openWeatherApiKey}&units=imperial`;
  const response = await fetch(url);

  if (!response.ok) {
    const errorBody = (await response.json()) as OpenWeatherErrorResponse;
    throw new OpenWeatherClientError(
      errorBody.message || "Failed to fetch forecast",
      response.status
    );
  }

  return (await response.json()) as OpenWeatherForecastResponse;
}
