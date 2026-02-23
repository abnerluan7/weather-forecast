import type { WeatherData } from "../../types/weather";
import WeatherIcon from "../WeatherIcon/WeatherIcon";
import ForecastCard from "../ForecastCard/ForecastCard";
import {
  PLACEHOLDER_MESSAGE,
  LOADING_MESSAGE,
} from "../../config/constants";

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
    <main
      className="flex-1 bg-linear-to-b from-gradient-start via-gradient-mid to-gradient-end
        flex flex-col items-center py-6 px-4 md:py-8 md:px-10 overflow-y-auto"
    >
      <h1 className="text-xl font-semibold text-white mb-4 text-center">
        Weather
      </h1>

      {isLoading && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-white text-lg text-center">
          <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
          <p>{LOADING_MESSAGE}</p>
        </div>
      )}

      {error && !isLoading && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-white text-lg text-center">
          <p className="bg-red-500/25 px-6 py-3 rounded-lg text-white border border-white/20">
            {error}
          </p>
        </div>
      )}

      {!data && !isLoading && !error && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-white text-lg text-center">
          <WeatherIcon main="Clear" size="large" />
          <p>{PLACEHOLDER_MESSAGE}</p>
        </div>
      )}

      {data && !isLoading && (
        <>
          <div className="flex flex-col items-center gap-0.5 flex-1 justify-center">
            <WeatherIcon main={data.current.main} size="large" />
            <h2 className="text-[28px] md:text-4xl font-bold text-white mt-3 text-shadow-sm">
              {data.current.city}
            </h2>
            <span className="text-[40px] md:text-5xl font-light text-white text-shadow-sm">
              {data.current.temp}°
            </span>
            <span className="text-base text-white/85 capitalize mt-1">
              {data.current.description}
            </span>
          </div>

          <div className="flex gap-4 md:gap-8 my-4 mb-6">
            <div className="flex flex-col items-center gap-1 bg-white/15 rounded-[10px] py-2 px-3.5 md:py-2.5 md:px-5">
              <span className="text-[11px] font-medium text-white/70 uppercase tracking-wide">
                Feels like
              </span>
              <span className="text-lg font-semibold text-white">
                {data.current.feelsLike}°
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white/15 rounded-[10px] py-2 px-3.5 md:py-2.5 md:px-5">
              <span className="text-[11px] font-medium text-white/70 uppercase tracking-wide">
                Humidity
              </span>
              <span className="text-lg font-semibold text-white">
                {data.current.humidity}%
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white/15 rounded-[10px] py-2 px-3.5 md:py-2.5 md:px-5">
              <span className="text-[11px] font-medium text-white/70 uppercase tracking-wide">
                Wind
              </span>
              <span className="text-lg font-semibold text-white">
                {data.current.windSpeed} mph
              </span>
            </div>
          </div>

          <div className="w-full max-w-[640px]">
            <h3 className="text-lg font-semibold text-white mb-4 text-center">
              5-Day Forecast
            </h3>
            <div className="flex gap-3 w-full flex-wrap md:flex-nowrap">
              {data.forecast.map((day) => (
                <ForecastCard key={day.day} forecast={day} />
              ))}
            </div>
          </div>

          <div className="mt-6 max-w-[640px] text-center">
            <p className="text-[10px] leading-relaxed text-white/65 mb-1">
              Users are advised to consult official government sources and
              exercise their own judgment when making decisions based on weather
              conditions. The App and its developers are not liable for any
              direct, indirect, incidental, or consequential damages or losses
              arising from the use of or reliance on information provided by the
              App.
            </p>
            <p className="text-[10px] leading-relaxed text-white/65">
              By using this App, you agree to assume full responsibility for any
              decisions or actions taken based on its content.
            </p>
          </div>
        </>
      )}
    </main>
  );
}
