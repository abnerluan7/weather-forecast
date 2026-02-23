import { useWeather } from "./hooks/useWeather";
import ErrorBoundary from "./components/ErrorBoundary";
import SearchPanel from "./components/SearchPanel/SearchPanel";
import WeatherDisplay from "./components/WeatherDisplay/WeatherDisplay";
import "./App.css";

function App() {
  const { weatherData, isLoading, error, searchCity } = useWeather();

  return (
    <ErrorBoundary>
      <div className="app">
        <SearchPanel onSearch={searchCity} isLoading={isLoading} />
        <WeatherDisplay data={weatherData} isLoading={isLoading} error={error} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
