import type { ForecastDay } from "../../types/weather";

interface ForecastCardProps {
  forecast: ForecastDay;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <div className="bg-white/18 backdrop-blur-[6px] rounded-xl py-4 px-3 flex flex-col items-center gap-2 min-w-[90px] flex-1">
      <span className="text-sm font-semibold text-white">
        {forecast.day}
      </span>
      <div className="flex gap-5">
        <span className="text-xs font-medium text-white/80">L</span>
        <span className="text-xs font-medium text-white/80">H</span>
      </div>
      <div className="flex gap-3">
        <span className="text-base font-semibold text-white">
          {forecast.tempMin}°
        </span>
        <span className="text-base font-semibold text-white">
          {forecast.tempMax}°
        </span>
      </div>
    </div>
  );
}
