import { Animated } from 'react-native';

export type Coordinate = { latitude: number; longitude: number };

export const TOOLTIP_FADE_DURATION = {
  show: 200,
  hide: 150,
};

export const WEATHER_ERRORS = {
  fetchFailed: 'Failed to fetch weather data',
};

export async function computeTooltipPosition(
  mapRef: React.RefObject<any>,
  coordinate: Coordinate,
  setTooltipPos: (p: { x: number; y: number }) => void,
) {
  if (!mapRef.current) return;
  try {
    const point = await mapRef.current.pointForCoordinate(coordinate);
    if (point) setTooltipPos(point);
  } catch {
    /* no-op */
  }
}

export function resetTooltip(
  setTooltipPos: (v: { x: number; y: number } | null) => void,
  setIsTooltipVisible: (v: boolean) => void,
) {
  setTooltipPos(null);
  setIsTooltipVisible(false);
}

export async function showTooltipAtCoord(
  coordinate: Coordinate,
  computeFn: (coord: Coordinate) => Promise<void>,
  setIsTooltipVisible: (v: boolean) => void,
) {
  await computeFn(coordinate);
  setIsTooltipVisible(true);
}

export async function updateTooltipIfNeeded(
  coord: Coordinate | null,
  isTooltipVisible: boolean,
  isRegionChanging: boolean,
  computeFn: (coord: Coordinate) => Promise<void>,
  IS_ANDROID: boolean,
) {
  if (!coord || !isTooltipVisible) return;
  if (IS_ANDROID && isRegionChanging) return;
  await computeFn(coord);
}

export function animateTooltipFade(fadeAnim: Animated.Value, visible: boolean) {
  Animated.timing(fadeAnim, {
    toValue: visible ? 1 : 0,
    duration: visible ? TOOLTIP_FADE_DURATION.show : TOOLTIP_FADE_DURATION.hide,
    useNativeDriver: true,
  }).start();
}
