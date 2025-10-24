import type { DailyForecast } from '../services/weather';

export const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';

export function mapWeatherError(status: number, fallback?: string): string {
  switch (status) {
    case 401:
      return 'Invalid or missing OpenWeather API key. Check your configuration.';
    case 404:
      return 'Weather data not found for the specified location.';
    case 429:
      return 'Too many requests to OpenWeather. Please try again later.';
    default:
      return fallback || 'An error occurred while fetching data from OpenWeather.';
  }
}

export async function requestWeather<T>(path: string, apiKey: string): Promise<T> {
  const res = await fetch(`${WEATHER_BASE_URL}${path}&appid=${apiKey}`);
  let data: any = null;

  try {
    data = await res.json();
  } catch {
    throw new Error('OpenWeather returned an invalid JSON response.');
  }

  if (!res.ok) {
    throw new Error(mapWeatherError(res.status, data?.message));
  }

  return data as T;
}

export function extractUniqueDays(list: any[]): any[] {
  const daysMap = new Map<string, any>();

  list.forEach((entry) => {
    const date = new Date(entry.dt * 1000);
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    if (!daysMap.has(day)) daysMap.set(day, entry);
  });

  return Array.from(daysMap.values());
}

export function mapForecastDays(list: any[]): DailyForecast[] {
  if (!Array.isArray(list)) {
    throw new Error('Invalid forecast data structure.');
  }

  return list.slice(0, 5).map((d: any) => ({
    date: new Date(d.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
    tempDay: d.main.temp,
    tempNight: d.main.temp_min,
    description: d.weather?.[0]?.description ?? '',
    icon: d.weather?.[0]?.icon ?? '01d',
  }));
}
