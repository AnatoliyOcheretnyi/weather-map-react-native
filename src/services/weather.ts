import { getEnvValue, requestWeather, extractUniqueDays, mapForecastDays } from '../utils';

const API_KEY = getEnvValue('WEATHER_API_KEY');

export type WeatherNow = {
  temp: number;
  description: string;
  icon: string;
  name: string;
};

export type DailyForecast = {
  date: string;
  tempDay: number;
  tempNight: number;
  description: string;
  icon: string;
};

export async function getWeatherByCoords(lat: number, lon: number): Promise<WeatherNow> {
  const data = await requestWeather<any>(
    `/weather?lat=${lat}&lon=${lon}&units=metric&lang=en`,
    API_KEY,
  );

  return {
    temp: data.main.temp,
    description: data.weather?.[0]?.description ?? '',
    icon: data.weather?.[0]?.icon ?? '01d',
    name: data.name,
  };
}

export async function getWeatherForecast(lat: number, lon: number): Promise<DailyForecast[]> {
  const data = await requestWeather<any>(
    `/forecast?lat=${lat}&lon=${lon}&units=metric&lang=en`,
    API_KEY,
  );

  if (!Array.isArray(data?.list)) {
    throw new Error('OpenWeather returned an unexpected forecast structure.');
  }

  const days = extractUniqueDays(data.list);
  return mapForecastDays(days);
}
