export interface OpenWeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface OpenWeatherCurrentResponse {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    feels_like: number;
  };
  weather: OpenWeatherCondition[];
  wind: {
    speed: number;
  };
}

export interface OpenWeatherForecastItem {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
  };
  weather: OpenWeatherCondition[];
}

export interface OpenWeatherForecastResponse {
  list: OpenWeatherForecastItem[];
}

export interface OpenWeatherErrorResponse {
  message?: string;
}
