import { useState, FormEvent } from "react";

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
    <aside
      className="w-full bg-white flex flex-col p-5 border-b border-panel-border
        md:w-[260px] md:min-w-[260px] md:py-8 md:px-6 md:border-b-0 md:border-r md:justify-between"
    >
      <div>
        <h2 className="text-2xl font-bold text-panel-title mb-5">Search</h2>
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative w-full">
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 text-placeholder pointer-events-none"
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
              className="w-full py-2.5 pl-3.5 pr-9 border-[1.5px] border-input-border rounded-md
                text-sm text-input-text bg-white outline-none transition-colors duration-200
                placeholder:text-placeholder
                focus:border-input-focus focus:ring-3 focus:ring-input-focus/10
                disabled:opacity-50"
              placeholder="Search by city"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isLoading}
              aria-label="Search city"
            />
          </div>
        </form>
      </div>

      <div className="hidden md:block mt-auto">
        <p className="text-[10px] leading-relaxed text-disclaimer">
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
