import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import WeatherIcon from "./WeatherIcon";

describe("WeatherIcon", () => {
  it("renders with the correct icon class for Clear weather", () => {
    const { container } = render(<WeatherIcon main="Clear" />);
    const icon = container.querySelector("i");
    expect(icon).toHaveClass("wi-day-sunny");
    expect(icon).toHaveClass("weather-icon--large");
  });

  it("renders with small size when specified", () => {
    const { container } = render(<WeatherIcon main="Rain" size="small" />);
    const icon = container.querySelector("i");
    expect(icon).toHaveClass("wi-rain");
    expect(icon).toHaveClass("weather-icon--small");
  });

  it("falls back to sunny icon for unknown weather type", () => {
    const { container } = render(<WeatherIcon main="Unknown" />);
    const icon = container.querySelector("i");
    expect(icon).toHaveClass("wi-day-sunny");
  });
});
