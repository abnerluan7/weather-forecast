import { useState, FormEvent } from "react";
import "./SearchPanel.css";

interface SearchPanelProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export default function SearchPanel({ onSearch, isLoading }: SearchPanelProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  return (
    <aside className="search-panel">
      <div className="search-panel__top">
        <h2 className="search-panel__title">Search</h2>
        <form onSubmit={handleSubmit} className="search-panel__form">
          <div className="search-panel__input-wrapper">
            <svg
              className="search-panel__icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="search-panel__input"
              placeholder="Search by city"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isLoading}
              aria-label="Search city"
            />
          </div>
        </form>
      </div>

      <div className="search-panel__disclaimer">
        <p>
          The information provided by this weather application is for general
          informational purposes only. All weather data, forecasts, and alerts
          are obtained from third-party sources and are provided "as is" without
          warranty of any kind, either express or implied. While we strive to
          provide accurate and timely information, we make no representations or
          warranties of any kind regarding the accuracy, completeness,
          reliability, or suitability of the weather data presented.
        </p>
      </div>
    </aside>
  );
}
