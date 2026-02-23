import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ForecastCard from "./ForecastCard";

describe("ForecastCard", () => {
  const mockForecast = {
    day: "Tuesday",
    tempMin: 65,
    tempMax: 82,
    main: "Clear",
    icon: "01d",
  };

  it("renders the day name", () => {
    render(<ForecastCard forecast={mockForecast} />);
    expect(screen.getByText("Tuesday")).toBeInTheDocument();
  });

  it("renders L and H labels", () => {
    render(<ForecastCard forecast={mockForecast} />);
    expect(screen.getByText("L")).toBeInTheDocument();
    expect(screen.getByText("H")).toBeInTheDocument();
  });

  it("renders min and max temperatures", () => {
    render(<ForecastCard forecast={mockForecast} />);
    expect(screen.getByText("65°")).toBeInTheDocument();
    expect(screen.getByText("82°")).toBeInTheDocument();
  });
});
