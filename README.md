# Weather Forecast App

A weather forecast application built with React, TypeScript, Node.js, and Express that displays current weather and a 5-day forecast for any searchable city.

## Architecture

- **Backend** (`/backend`): Node.js + Express + TypeScript API server that proxies OpenWeatherMap API calls, keeping the API key secure on the server side.
- **Frontend** (`/frontend`): React + TypeScript + Vite SPA with a clean, responsive UI matching the provided reference design.

### Technical Decisions

- **Vite** over CRA for faster dev experience and smaller bundle size
- **Express proxy** to keep the OpenWeatherMap API key server-side (security best practice)
- **CSS modules pattern** with BEM naming for maintainable, scoped styles
- **Weather Icons** (Erik Flowers) loaded via CDN for weather condition icons
- **Inter font** from Google Fonts as specified in the requirements
- **Vite dev proxy** configured to forward `/api` requests to the backend, avoiding CORS issues in development

### Data Flow

1. User types a city name and presses Enter
2. Frontend sends GET request to `/api/weather?city=X`
3. Backend fetches current weather + 5-day forecast from OpenWeatherMap in parallel
4. Backend processes and groups forecast data by day, calculating min/max temps
5. Frontend receives the response and renders current weather + forecast cards

## External API — OpenWeatherMap

This application uses the [OpenWeatherMap API](https://openweathermap.org/api) as its weather data source. The backend calls two endpoints:

| Endpoint                 | Purpose                                                                        | Docs                                                   |
| ------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `GET /data/2.5/weather`  | Current weather for a city (temperature, humidity, wind, condition)            | [Current Weather](https://openweathermap.org/current)  |
| `GET /data/2.5/forecast` | 5-day forecast in 3-hour intervals (grouped into daily min/max by our backend) | [5 Day Forecast](https://openweathermap.org/forecast5) |

Both calls use imperial units (Fahrenheit, mph) and are made in parallel for performance.

### Getting an API Key

1. Create a free account at https://openweathermap.org/
2. Go to https://home.openweathermap.org/api_keys
3. Copy your API key
4. Paste it in `backend/.env` as `OPENWEATHER_API_KEY=your_key_here`

> **Note:** New API keys can take up to 2 hours to activate after creation. The free tier allows 60 calls/minute, which is sufficient for development and light usage.

### Why a Backend Proxy?

The API key is kept server-side in the Express backend (`backend/.env`) and never exposed to the browser. The frontend calls our own `/api/weather` endpoint, which proxies the request to OpenWeatherMap. This prevents API key leakage in client-side code.

## Prerequisites

- Node.js 18+ (for native `fetch` support)
- An OpenWeatherMap API key (free tier) — see instructions above

## Setup & Run

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env and add your OpenWeatherMap API key
npm install
npm run dev
```

The backend will start on `http://localhost:3001`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` with API requests proxied to the backend.

### Production Build

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
# Serve the dist/ folder with any static file server
```

## Usage

1. Open `http://localhost:5173` in your browser
2. Type a city name in the search field (e.g., "Chicago")
3. Press Enter to see the current weather and 5-day forecast
