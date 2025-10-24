import React, { memo, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { Marker } from 'react-native-maps';

import { theme } from '../../theme';

type Props = {
  coordinate: { latitude: number; longitude: number };
  temperature?: number | null;
  onPress?: () => void;
  markerKey?: string | number;
};

const ANCHOR = { x: 0.5, y: 0.5 };

function WeatherMarker({ coordinate, temperature, onPress, markerKey }: Props) {
  const roundedTemp = useMemo(
    () => (typeof temperature === 'number' ? Math.round(temperature) : null),
    [temperature],
  );

  return (
    <Marker key={markerKey ?? 'marker'} coordinate={coordinate} anchor={ANCHOR} onPress={onPress}>
      <View style={styles.markerCircle}>
        {roundedTemp !== null && <Text style={styles.markerLabel}>{roundedTemp}°</Text>}
      </View>
    </Marker>
  );
}

export default memo(WeatherMarker);

const styles = StyleSheet.create({
  markerCircle: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    width: theme.layout.markerSize,
    height: theme.layout.markerSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: theme.layout.borderWidthThin,
    borderColor: theme.colors.white,
    elevation: theme.shadow.elevation,
  },
  markerLabel: {
    color: theme.colors.white,
    fontWeight: theme.font.weightBold,
    fontSize: theme.font.sizeSm,
  },
});
