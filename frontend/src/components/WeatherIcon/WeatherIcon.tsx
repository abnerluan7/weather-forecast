import "./WeatherIcon.css";

interface WeatherIconProps {
  main: string;
  size?: "large" | "small";
}

const iconMap: Record<string, string> = {
  Clear: "wi-day-sunny",
  Clouds: "wi-cloudy",
  Rain: "wi-rain",
  Drizzle: "wi-sprinkle",
  Thunderstorm: "wi-thunderstorm",
  Snow: "wi-snow",
  Mist: "wi-fog",
  Fog: "wi-fog",
  Haze: "wi-day-haze",
  Smoke: "wi-smoke",
  Dust: "wi-dust",
  Sand: "wi-sandstorm",
  Tornado: "wi-tornado",
};

export default function WeatherIcon({
  main,
  size = "large",
}: WeatherIconProps) {
  const iconClass = iconMap[main] || "wi-day-sunny";

  return (
    <i className={`wi ${iconClass} weather-icon weather-icon--${size}`} />
  );
}
