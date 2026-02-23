import { config } from "../config/environment";

export class ValidationError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

export function validateCityParam(city: unknown): string {
  if (!city || typeof city !== "string") {
    throw new ValidationError("City parameter is required", 400);
  }
  return city;
}

export function validateApiKeyConfigured(): void {
  if (!config.openWeatherApiKey) {
    throw new ValidationError("API key not configured", 500);
  }
}
