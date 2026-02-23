export interface CurrentWeather {
  city: string;
  country: string;
  temp: number;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  main: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

export interface ForecastDay {
  day: string;
  tempMin: number;
  tempMax: number;
  main: string;
  icon: string;
}

export interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastDay[];
}
