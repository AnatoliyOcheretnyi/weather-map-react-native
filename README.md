# WeatherMap Test Task 🌦️

This repository contains a **test assignment** — an Expo-based React Native weather application that allows users to:

- Search for cities via OpenWeather API
- View a 7-day weather forecast
- Long-press on a map to see real-time weather data at that location

---

## 🧩 Tech Stack

- **React Native + Expo** (bare workflow compatible)
- **TypeScript**
- **React Navigation** (bottom tab navigation)
- **React Native Maps** (Google Maps integration)
- **OpenWeather API** for forecasts
- **Theming & reusable UI system**
- **Environment variables** via `.env` and `app.config.ts`

---

## 🚀 Features

- **Map interaction:** Long press anywhere on the map to fetch live weather data
- **Animated tooltip:** Smooth fade-in/out of weather info
- **Weather search:** Search any city, auto-load top result
- **Forecast list:** 7-day forecast with temperature, description, and icons
- **Error handling:** Clear UI feedback when no city is found or API fails
- **Consistent theme:** Centralized color, typography, spacing, and elevation system in `theme.ts`
- **Texts module:** Centralized UI strings in `texts.ts` (ready for localization / i18n)

---

## 🧰 Requirements

- Node.js 18 or newer
- Yarn (recommended) or npm
- Expo CLI (installed automatically on first run)

---

## 🏁 Getting Started

1. **Install dependencies:**

   ```bash
   yarn install

   ```

2. **Create a .env file in the project root:**
   yarn installGOOGLE_MAPS_API_KEY=your-google-maps-api-key
   WEATHER_API_KEY=your-weather-api-key

3. **Run the app:**
   npx expo start
   WEATHER_API_KEY=your-weather-api-key

4. **Project Structure:**
   src/
   ├── components/
   │ ├── atoms/ # Basic building blocks (Screen, Marker, etc.)
   │ ├── molecules/ # Combined UI components (Tooltip, Search)
   │ └── organisms/ # Larger composite components (Forecast list)
   ├── hooks/ # Custom React hooks (logic and state handling)
   ├── screens/ # Screen modules (MapScreen, WeatherScreen)
   ├── services/ # API integrations (OpenWeather)
   ├── utils/ # Reusable helpers and constants
   ├── theme/ # Centralized theme and design tokens
   └── texts/ # Localizable UI strings

5. **Project Structure:**
   yarn lint — run ESLint checks
   yarn fix — auto-fix lint errors
   yarn format — format code with Prettier

6. **Notes:**
   The project follows a feature-driven architecture for scalability.
   Theme-driven styling ensures visual consistency across components.
   All strings are stored in texts.ts for easy translation and reuse.
   Designed with clean code principles and minimal external dependencies.
