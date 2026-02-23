import type { ErrorRequestHandler } from "express";
import { OpenWeatherClientError } from "../clients/openWeatherClient";
import { ValidationError } from "../utils/validators";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error("Weather API error:", err.message);

  if (err instanceof ValidationError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof OpenWeatherClientError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  res.status(500).json({ error: "Failed to fetch weather data" });
};
