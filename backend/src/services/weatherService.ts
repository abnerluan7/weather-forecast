import type { OpenWeatherForecastItem } from "../types/openWeather";
import type { WeatherResponse, ForecastDayResponse } from "../types/weather";
import {
  fetchCurrentWeather,
  fetchForecast,
} from "../clients/openWeatherClient";

export async function getWeatherForCity(
  city: string
): Promise<WeatherResponse> {
  const [current, forecast] = await Promise.all([
    fetchCurrentWeather(city),
    fetchForecast(city),
  ]);

  return {
    current: {
      city: current.name,
      country: current.sys.country,
      temp: Math.round(current.main.temp),
      tempMin: Math.round(current.main.temp_min),
      tempMax: Math.round(current.main.temp_max),
      description: current.weather[0].description,
      icon: current.weather[0].icon,
      main: current.weather[0].main,
      humidity: current.main.humidity,
      windSpeed: Math.round(current.wind.speed),
      feelsLike: Math.round(current.main.feels_like),
    },
    forecast: groupForecastByDay(forecast.list),
  };
}

function groupForecastByDay(
  list: OpenWeatherForecastItem[]
): ForecastDayResponse[] {
  const days: Record<
    string,
    { date: string; temps: number[]; icons: string[]; mains: string[] }
  > = {};

  for (const item of list) {
    const date = item.dt_txt.split(" ")[0];
    if (!days[date]) {
      days[date] = { date, temps: [], icons: [], mains: [] };
    }
    days[date].temps.push(item.main.temp_min, item.main.temp_max);
    days[date].icons.push(item.weather[0].icon);
    days[date].mains.push(item.weather[0].main);
  }

  return Object.values(days)
    .slice(0, 5)
    .map((day) => {
      const dayDate = new Date(day.date + "T12:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const isToday = dayDate.toDateString() === today.toDateString();
      const dayName = isToday
        ? "Today"
        : dayDate.toLocaleDateString("en-US", { weekday: "long" });

      const mainCounts: Record<string, number> = {};
      for (const m of day.mains) {
        mainCounts[m] = (mainCounts[m] || 0) + 1;
      }
      const dominantMain = Object.entries(mainCounts).sort(
        (a, b) => b[1] - a[1]
      )[0][0];

      return {
        day: dayName,
        tempMin: Math.round(Math.min(...day.temps)),
        tempMax: Math.round(Math.max(...day.temps)),
        main: dominantMain,
        icon: day.icons[Math.floor(day.icons.length / 2)],
      };
    });
}
