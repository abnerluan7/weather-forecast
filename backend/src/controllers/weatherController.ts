import type { Request, Response, NextFunction } from "express";
import {
  validateCityParam,
  validateApiKeyConfigured,
} from "../utils/validators";
import { getWeatherForCity } from "../services/weatherService";

export async function getWeather(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    validateApiKeyConfigured();
    const city = validateCityParam(req.query.city);
    const weatherData = await getWeatherForCity(city);
    res.json(weatherData);
  } catch (error) {
    next(error);
  }
}
