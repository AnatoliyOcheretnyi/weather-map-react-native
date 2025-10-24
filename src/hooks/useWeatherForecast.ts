import { useState, useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { searchCities, getWeatherForecast, DailyForecast } from '../services';
import type { TabScreenProps, TabRoutes } from '../navigation/types/tabs.types';
import { resetForecastState, loadCityForecast, WEATHER_MESSAGES, CityCandidate } from '../utils';

type WeatherScreenProps = TabScreenProps<TabRoutes.WEATHER>;

const useWeatherForecast = ({ route, navigation }: WeatherScreenProps) => {
  const [query, setQuery] = useState(route.params?.city ?? '');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CityCandidate[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [forecast, setForecast] = useState<DailyForecast[]>([]);
  const [forecastLoading, setForecastLoading] = useState(false);
  const [forecastError, setForecastError] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState(route.params?.city ?? '');
  const [isSearchEnabled, setIsSearchEnabled] = useState(true);

  const resetState = useCallback(() => {
    resetForecastState(
      setResults,
      setError,
      setForecast,
      setForecastError,
      setActiveCity,
      setQuery,
      navigation,
    );
    setIsSearchEnabled(true);
  }, [navigation]);

  const loadForecast = useCallback(async (lat: number, lon: number, label?: string) => {
    setForecastLoading(true);
    setForecastError(null);
    await loadCityForecast(
      lat,
      lon,
      label,
      setForecast,
      setForecastError,
      setActiveCity,
      setQuery,
      getWeatherForecast,
    );
    setForecastLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      const { city, lat, lon } = route.params ?? {};

      if (city && typeof lat === 'number' && typeof lon === 'number') {
        setActiveCity(city);
        setQuery(city);
        setIsSearchEnabled(false);
        loadForecast(lat, lon, city);

        return () => {
          navigation.setParams({ city: undefined, lat: undefined, lon: undefined });
        };
      }

      resetState();
      return undefined;
    }, [route.params?.city, route.params?.lat, route.params?.lon, loadForecast, resetState]),
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', () => {
      if (navigation.isFocused()) resetState();
    });
    return unsubscribe;
  }, [navigation, resetState]);

  const handleChangeQuery = useCallback((text: string) => {
    setQuery(text);
    setIsSearchEnabled(true);
  }, []);

  const onSearch = useCallback(async () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);

    try {
      const items = await searchCities(trimmed);
      setResults(items);

      if (items.length === 0) {
        setError(WEATHER_MESSAGES.notFound);
      } else {
        const top = items[0];
        setActiveCity(top.formatted);
        loadForecast(top.lat, top.lon, top.formatted);
      }
    } catch (e: any) {
      setError(e?.message ?? WEATHER_MESSAGES.searchError);
    } finally {
      setLoading(false);
    }
  }, [query, loadForecast]);

  return {
    // state
    query,
    setQuery: handleChangeQuery,
    loading,
    results,
    error,
    forecast,
    forecastLoading,
    forecastError,
    activeCity,
    isSearchEnabled,
    // actions
    onSearch,
    loadForecast,
    resetState,
  };
};

export default useWeatherForecast;
