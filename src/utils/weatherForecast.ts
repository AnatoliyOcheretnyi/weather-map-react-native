import type { DailyForecast } from '../services';

import type { CityCandidate } from '../utils';

import { texts } from '../texts';

export const WEATHER_MESSAGES = {
  notFound: texts.weatherError.notFound,
  forecastFailed: texts.weatherError.forecastFailed,
  searchError: texts.weatherError.searchError,
};

export function resetForecastState(
  setResults: (v: CityCandidate[]) => void,
  setError: (v: string | null) => void,
  setForecast: (v: DailyForecast[]) => void,
  setForecastError: (v: string | null) => void,
  setActiveCity: (v: string) => void,
  setQuery: (v: string) => void,
  navigation: any,
) {
  setResults([]);
  setError(null);
  setForecast([]);
  setForecastError(null);
  setActiveCity('');
  setQuery('');
  navigation.setParams({ city: undefined, lat: undefined, lon: undefined });
}

export async function loadCityForecast(
  lat: number,
  lon: number,
  label: string | undefined,
  setForecast: (v: DailyForecast[]) => void,
  setForecastError: (v: string | null) => void,
  setActiveCity: (v: string) => void,
  setQuery: (v: string) => void,
  getWeatherForecast: (lat: number, lon: number) => Promise<DailyForecast[]>,
) {
  try {
    const list = await getWeatherForecast(lat, lon);
    setForecast(list);
    if (label) {
      setActiveCity(label);
      setQuery(label);
    }
  } catch (e: unknown) {
    setForecast([]);
    setForecastError(e instanceof Error ? e.message : WEATHER_MESSAGES.forecastFailed);
  }
}
