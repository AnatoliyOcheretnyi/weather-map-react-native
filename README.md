# WeatherMap Test Task

This repository documents a test assignment: an Expo-managed React Native weather application that lets evaluators explore the project’s structure, tooling, and feature set.

## Tech Stack
- React Native + Expo (managed workflow)
- TypeScript
- React Navigation (bottom tabs)
- React Native Maps (Google Maps provider)
- OpenWeather API
- Environment variables wired through `.env` and `app.config.ts`

## Key Features
- Long-press on the map to fetch live weather data
- Animated tooltip for contextual weather details
- City search with automatic selection of the top match
- Seven-day forecast list with temperature, description, and iconography
- Centralized theming via `theme.ts`
- Localizable strings consolidated in `texts.ts`
- Graceful error states for empty results and network failures

## Requirements
- Node.js 18 or newer
- Yarn (recommended) or npm
- Expo CLI (installed automatically on first `npx expo` run)

## Getting Started
1. Install dependencies:
   ```bash
   yarn install
   ```
2. Create a `.env` file in the project root:
   ```dotenv
   GOOGLE_MAPS_API_KEY=your-google-maps-api-key
   WEATHER_API_KEY=your-weather-api-key
   ```
3. Start the development server with Expo:
   ```bash
   npx expo start
   ```
   Optional platform targets:
   - `npx expo start --android`
   - `npx expo start --ios`
   - `npx expo start --web`

## Project Structure
```text
src/
├── components/
│   ├── atoms/        # Fundamental UI building blocks (Screen, Marker, etc.)
│   ├── molecules/    # Composed UI elements (Tooltip, Search)
│   └── organisms/    # Higher-level composites (Forecast list)
├── hooks/            # Custom hooks for state and logic
├── screens/          # Screen modules (MapScreen, WeatherScreen)
├── services/         # API integrations (OpenWeather)
├── utils/            # Shared helpers and constants
├── theme/            # Centralized theme and design tokens
└── texts/            # Localizable UI copy
```

## Useful Scripts
- `npx expo doctor` — validate Expo configuration
- `npx expo prebuild` — generate native projects if needed
- `yarn lint` — run ESLint checks
- `yarn fix` — auto-fix lint issues
- `yarn format` — format code with Prettier

## Notes
- The codebase follows a feature-oriented folder structure for scalability.
- Theme-driven styling ensures consistent colors, spacing, and typography.
- All user-facing strings live in `texts.ts`, simplifying future localization.
