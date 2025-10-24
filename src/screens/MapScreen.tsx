import React, { useCallback, useMemo } from 'react';
import { StyleSheet } from 'react-native';

import MapView from 'react-native-maps';

import { useMapWeather } from '../hooks';

import { Screen, WeatherMarker } from '../components/atoms';
import { Tooltip } from '../components/molecules';

import { TabScreenProps, TabRoutes } from '../navigation/types/tabs.types';
import { DEFAULT_MAP_REGION, IS_ANDROID } from '../utils';

type Props = TabScreenProps<TabRoutes.MAP>;

export default function MapScreen({ navigation }: Props) {
  const {
    mapRef,
    coord,
    weather,
    loading,
    error,
    tooltipPos,
    fadeAnim,
    markerKey,
    onLongPress,
    onMarkerPress,
    handleRegionChangeComplete,
    updateTooltipPosition,
    setIsTooltipVisible,
    setCoord,
    setTooltipPos,
  } = useMapWeather();

  const initialRegion = useMemo(() => DEFAULT_MAP_REGION, []);
  const hideTooltip = useCallback(() => setIsTooltipVisible(false), [setIsTooltipVisible]);

  const navigateToWeather = useCallback(() => {
    if (!weather || !coord) return;
    navigation.navigate(TabRoutes.WEATHER, {
      city: weather.name,
      lat: coord.latitude,
      lon: coord.longitude,
    });
    setCoord(null);
    setTooltipPos(null);
    setIsTooltipVisible(false);
  }, [navigation, weather, coord, setCoord, setTooltipPos, setIsTooltipVisible]);

  return (
    <Screen>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        mapType="standard"
        onLongPress={onLongPress}
        onPanDrag={hideTooltip}
        onRegionChange={() => IS_ANDROID && hideTooltip()}
        onRegionChangeComplete={handleRegionChangeComplete}
        onLayout={updateTooltipPosition}
        initialRegion={initialRegion}
      >
        {coord && (
          <WeatherMarker
            coordinate={coord}
            temperature={weather?.temp}
            onPress={onMarkerPress}
            markerKey={`marker-${markerKey}`}
          />
        )}
      </MapView>

      <Tooltip
        fadeAnim={fadeAnim}
        tooltipPos={tooltipPos}
        loading={loading}
        error={error}
        weather={weather}
        onPressNavigate={navigateToWeather}
      />
    </Screen>
  );
}
