import type { ForecastDay } from "../../types/weather";
import "./ForecastCard.css";

interface ForecastCardProps {
  forecast: ForecastDay;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <div className="forecast-card">
      <span className="forecast-card__day">{forecast.day}</span>
      <div className="forecast-card__temps">
        <span className="forecast-card__label">L</span>
        <span className="forecast-card__label">H</span>
      </div>
      <div className="forecast-card__values">
        <span className="forecast-card__temp">{forecast.tempMin}°</span>
        <span className="forecast-card__temp">{forecast.tempMax}°</span>
      </div>
    </div>
  );
}
