import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || "3001", 10),
  openWeatherApiKey: process.env.OPENWEATHER_API_KEY || "",
  openWeatherBaseUrl: "https://api.openweathermap.org/data/2.5",
} as const;
