import { useWeather } from "./hooks/useWeather";
import ErrorBoundary from "./components/ErrorBoundary";
import SearchPanel from "./components/SearchPanel/SearchPanel";
import WeatherDisplay from "./components/WeatherDisplay/WeatherDisplay";

function App() {
  const { weatherData, isLoading, error, searchCity } = useWeather();

  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen md:flex-row md:h-screen">
        <SearchPanel onSearch={searchCity} isLoading={isLoading} />
        <WeatherDisplay data={weatherData} isLoading={isLoading} error={error} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
