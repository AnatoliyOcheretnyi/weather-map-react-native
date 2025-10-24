import React, { memo, useMemo } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  Pressable,
  Animated,
  StyleSheet,
  Platform,
} from 'react-native';

import type { WeatherNow } from '../../services';

import { theme } from '../../theme';
import { texts } from '../../texts';

type Props = {
  fadeAnim: Animated.Value;
  tooltipPos: { x: number; y: number } | null;
  loading: boolean;
  error: string | null;
  weather: WeatherNow | null;
  onPressNavigate: () => void;
};

const Tooltip = ({ fadeAnim, tooltipPos, loading, error, weather, onPressNavigate }: Props) => {
  if (!tooltipPos) return null;

  const containerStyle = useMemo(
    () => [
      styles.tooltipContainer,
      {
        left: tooltipPos.x - theme.layout.tooltipWidth / 2,
        top:
          tooltipPos.y -
          Platform.select({
            ios: theme.layout.tooltipOffsetY.ios,
            android: theme.layout.tooltipOffsetY.android,
            default: theme.layout.tooltipOffsetY.ios,
          }),

        opacity: fadeAnim,
        transform: [
          {
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [
                theme.layout.tooltipAnimTranslateY.from,
                theme.layout.tooltipAnimTranslateY.to,
              ],
            }),
          },
        ],
      },
    ],
    [tooltipPos, fadeAnim],
  );

  return (
    <Animated.View style={containerStyle}>
      <View style={styles.calloutBox}>
        {loading && (
          <View style={styles.row}>
            <ActivityIndicator size="small" />
            <Text style={styles.calloutText}>{texts.tooltip.loading}</Text>
          </View>
        )}

        {!loading && error && <Text style={styles.errorText}>{error}</Text>}

        {!loading && !error && weather && (
          <>
            <Text style={styles.cityText}>{weather.name || texts.tooltip.unknownPlace}</Text>
            <Text style={styles.tempText}>{Math.round(weather.temp)}°C</Text>
            <Text style={styles.calloutText}>{weather.description}</Text>
            <Pressable onPress={onPressNavigate}>
              <Text style={styles.calloutHint}>{texts.tooltip.hint}</Text>
            </Pressable>
          </>
        )}
      </View>
    </Animated.View>
  );
};

export default memo(Tooltip);

const styles = StyleSheet.create({
  tooltipContainer: {
    position: 'absolute',
    width: theme.layout.tooltipWidth,
    alignItems: 'center',
    zIndex: 9999,
  },
  calloutBox: {
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    alignItems: 'center',
    elevation: theme.shadow.elevation,
    shadowColor: theme.colors.shadow,
    shadowOpacity: theme.shadow.opacity,
    shadowRadius: theme.shadow.radius,
    shadowOffset: { width: 0, height: theme.shadow.offsetY },
  },
  calloutText: {
    fontSize: theme.font.sizeMd,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  calloutHint: {
    fontSize: theme.font.sizeSm,
    color: theme.colors.primary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
  cityText: {
    fontSize: theme.font.sizeLg,
    fontWeight: theme.font.weightSemi,
    marginBottom: 2,
    textAlign: 'center',
  },
  tempText: {
    fontSize: theme.font.sizeXl,
    fontWeight: theme.font.weightBold,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  errorText: {
    color: theme.colors.error,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
});
