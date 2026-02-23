import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WeatherDisplay from "./WeatherDisplay";
import type { WeatherData } from "../../types/weather";

const mockData: WeatherData = {
  current: {
    city: "Chicago",
    country: "US",
    temp: 80,
    tempMin: 69,
    tempMax: 81,
    description: "clear sky",
    icon: "01d",
    main: "Clear",
    humidity: 45,
    windSpeed: 12,
    feelsLike: 78,
  },
  forecast: [
    { day: "Today", tempMin: 69, tempMax: 81, main: "Clear", icon: "01d" },
    { day: "Tuesday", tempMin: 69, tempMax: 81, main: "Clear", icon: "01d" },
    {
      day: "Wednesday",
      tempMin: 69,
      tempMax: 81,
      main: "Clouds",
      icon: "03d",
    },
    {
      day: "Thursday",
      tempMin: 69,
      tempMax: 81,
      main: "Clear",
      icon: "01d",
    },
    { day: "Friday", tempMin: 69, tempMax: 81, main: "Rain", icon: "10d" },
  ],
};

describe("WeatherDisplay", () => {
  it("renders the Weather title", () => {
    render(<WeatherDisplay data={null} isLoading={false} error={null} />);
    expect(screen.getByText("Weather")).toBeInTheDocument();
  });

  it("shows placeholder message when no data", () => {
    render(<WeatherDisplay data={null} isLoading={false} error={null} />);
    expect(
      screen.getByText("Search for a city to see the weather forecast")
    ).toBeInTheDocument();
  });

  it("shows loading spinner when loading", () => {
    render(<WeatherDisplay data={null} isLoading={true} error={null} />);
    expect(screen.getByText("Loading weather data...")).toBeInTheDocument();
  });

  it("shows error message", () => {
    render(
      <WeatherDisplay data={null} isLoading={false} error="City not found" />
    );
    expect(screen.getByText("City not found")).toBeInTheDocument();
  });

  it("renders city name and temperature when data is provided", () => {
    render(<WeatherDisplay data={mockData} isLoading={false} error={null} />);
    expect(screen.getByText("Chicago")).toBeInTheDocument();
    expect(screen.getByText("80°")).toBeInTheDocument();
  });

  it("renders weather details (feels like, humidity, wind)", () => {
    render(<WeatherDisplay data={mockData} isLoading={false} error={null} />);
    expect(screen.getByText("78°")).toBeInTheDocument();
    expect(screen.getByText("45%")).toBeInTheDocument();
    expect(screen.getByText("12 mph")).toBeInTheDocument();
  });

  it("renders 5-day forecast section", () => {
    render(<WeatherDisplay data={mockData} isLoading={false} error={null} />);
    expect(screen.getByText("5-Day Forecast")).toBeInTheDocument();
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByText("Tuesday")).toBeInTheDocument();
    expect(screen.getByText("Wednesday")).toBeInTheDocument();
    expect(screen.getByText("Thursday")).toBeInTheDocument();
    expect(screen.getByText("Friday")).toBeInTheDocument();
  });

  it("renders bottom disclaimer when data is present", () => {
    render(<WeatherDisplay data={mockData} isLoading={false} error={null} />);
    expect(
      screen.getByText(/Users are advised to consult official/i)
    ).toBeInTheDocument();
  });
});
