import type { WeatherData } from "../../types/weather";
import WeatherIcon from "../WeatherIcon/WeatherIcon";
import ForecastCard from "../ForecastCard/ForecastCard";
import {
  PLACEHOLDER_MESSAGE,
  LOADING_MESSAGE,
} from "../../config/constants";
import "./WeatherDisplay.css";

interface WeatherDisplayProps {
  data: WeatherData | null;
  isLoading: boolean;
  error: string | null;
}

export default function WeatherDisplay({
  data,
  isLoading,
  error,
}: WeatherDisplayProps) {
  return (
    <main className="weather-display">
      <h1 className="weather-display__title">Weather</h1>

      {isLoading && (
        <div className="weather-display__message">
          <div className="weather-display__spinner" />
          <p>{LOADING_MESSAGE}</p>
        </div>
      )}

      {error && !isLoading && (
        <div className="weather-display__message">
          <p className="weather-display__error">{error}</p>
        </div>
      )}

      {!data && !isLoading && !error && (
        <div className="weather-display__message">
          <WeatherIcon main="Clear" size="large" />
          <p>{PLACEHOLDER_MESSAGE}</p>
        </div>
      )}

      {data && !isLoading && (
        <>
          <div className="weather-display__current">
            <WeatherIcon main={data.current.main} size="large" />
            <h2 className="weather-display__city">{data.current.city}</h2>
            <span className="weather-display__temp">
              {data.current.temp}°
            </span>
            <span className="weather-display__description">
              {data.current.description}
            </span>
          </div>

          <div className="weather-display__details">
            <div className="weather-display__detail">
              <span className="weather-display__detail-label">Feels like</span>
              <span className="weather-display__detail-value">
                {data.current.feelsLike}°
              </span>
            </div>
            <div className="weather-display__detail">
              <span className="weather-display__detail-label">Humidity</span>
              <span className="weather-display__detail-value">
                {data.current.humidity}%
              </span>
            </div>
            <div className="weather-display__detail">
              <span className="weather-display__detail-label">Wind</span>
              <span className="weather-display__detail-value">
                {data.current.windSpeed} mph
              </span>
            </div>
          </div>

          <div className="weather-display__forecast">
            <h3 className="weather-display__forecast-title">5-Day Forecast</h3>
            <div className="weather-display__forecast-cards">
              {data.forecast.map((day) => (
                <ForecastCard key={day.day} forecast={day} />
              ))}
            </div>
          </div>

          <div className="weather-display__bottom-disclaimer">
            <p>
              Users are advised to consult official government sources and
              exercise their own judgment when making decisions based on weather
              conditions. The App and its developers are not liable for any
              direct, indirect, incidental, or consequential damages or losses
              arising from the use of or reliance on information provided by the
              App.
            </p>
            <p>
              By using this App, you agree to assume full responsibility for any
              decisions or actions taken based on its content.
            </p>
          </div>
        </>
      )}
    </main>
  );
}
