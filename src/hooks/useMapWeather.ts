import { useState, useRef, useCallback, useEffect } from 'react';
import { Animated } from 'react-native';

import MapView, { LongPressEvent } from 'react-native-maps';

import { getWeatherByCoords, WeatherNow } from '../services';

import {
  animateTooltipFade,
  computeTooltipPosition,
  resetTooltip,
  showTooltipAtCoord,
  updateTooltipIfNeeded,
  WEATHER_ERRORS,
  Coordinate,
  IS_ANDROID,
} from '../utils';

const useMapWeather = () => {
  const mapRef = useRef<MapView | null>(null);

  const [coord, setCoord] = useState<Coordinate | null>(null);
  const [weather, setWeather] = useState<WeatherNow | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [isRegionChanging, setIsRegionChanging] = useState(false);
  const [markerKey, setMarkerKey] = useState(0);
  const [pendingShow, setPendingShow] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    animateTooltipFade(fadeAnim, isTooltipVisible);
  }, [isTooltipVisible]);

  const computeTooltip = useCallback(
    (coordinate: Coordinate) =>
      computeTooltipPosition(mapRef, coordinate, (point) => setTooltipPos(point)),
    [],
  );

  const updateTooltipPosition = useCallback(
    async () =>
      updateTooltipIfNeeded(coord, isTooltipVisible, isRegionChanging, computeTooltip, IS_ANDROID),
    [coord, isTooltipVisible, isRegionChanging, computeTooltip],
  );

  const fetchWeather = useCallback(
    async (coordinate: Coordinate) => {
      setWeather(null);
      setError(null);
      setLoading(true);
      resetTooltip(setTooltipPos, setIsTooltipVisible);

      try {
        const data = await getWeatherByCoords(coordinate.latitude, coordinate.longitude);
        setWeather(data);
        await showTooltipAtCoord(coordinate, computeTooltip, setIsTooltipVisible);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : WEATHER_ERRORS.fetchFailed);
      } finally {
        setLoading(false);
      }
    },
    [computeTooltip],
  );

  const onLongPress = useCallback(
    (e: LongPressEvent) => {
      const { coordinate } = e.nativeEvent;
      setCoord(coordinate);
      setMarkerKey((prev) => prev + 1);
      fetchWeather(coordinate);
    },
    [fetchWeather],
  );

  const onMarkerPress = useCallback(async () => {
    if (!coord) return;

    if (weather || error) {
      if (IS_ANDROID) {
        setIsTooltipVisible(false);
        setPendingShow(true);
      } else {
        await showTooltipAtCoord(coord, computeTooltip, setIsTooltipVisible);
      }
    }
  }, [coord, computeTooltip, weather, error]);

  const handleRegionChangeComplete = useCallback(async () => {
    if (IS_ANDROID) {
      setIsRegionChanging(false);

      if (pendingShow && coord && (weather || error)) {
        setPendingShow(false);
        await showTooltipAtCoord(coord, computeTooltip, setIsTooltipVisible);
        return;
      }
    }
    updateTooltipPosition();
  }, [pendingShow, coord, weather, error, computeTooltip, updateTooltipPosition]);

  useEffect(() => {
    if (coord && isTooltipVisible) updateTooltipPosition();
  }, [coord, isTooltipVisible, updateTooltipPosition]);

  return {
    // refs
    mapRef,
    fadeAnim,
    // state
    coord,
    weather,
    loading,
    error,
    tooltipPos,
    markerKey,
    // flags
    isTooltipVisible,
    setIsTooltipVisible,
    isRegionChanging,
    setIsRegionChanging,
    // handlers
    onLongPress,
    onMarkerPress,
    handleRegionChangeComplete,
    updateTooltipPosition,
    fetchWeather,
    setCoord,
    setTooltipPos,
  };
};

export default useMapWeather;
