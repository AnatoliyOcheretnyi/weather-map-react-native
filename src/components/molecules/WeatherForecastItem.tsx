import React, { memo, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import type { DailyForecast } from '../../services';

import { theme } from '../../theme';

type Props = {
  item: DailyForecast;
};

function WeatherForecastItem({ item }: Props) {
  const tempDay = useMemo(() => Math.round(item.tempDay), [item.tempDay]);
  const tempNight = useMemo(() => Math.round(item.tempNight), [item.tempNight]);

  return (
    <View style={styles.container}>
      <Text style={styles.day}>{item.date}</Text>
      <View style={styles.temps}>
        <Text style={styles.tempDay}>{tempDay}°</Text>
        <Text style={styles.tempNight}>{tempNight}°</Text>
      </View>
      <Text style={styles.desc}>{item.description}</Text>
    </View>
  );
}

export default memo(WeatherForecastItem);

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.forecastCardBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  day: {
    fontSize: theme.font.sizeLg,
    fontWeight: theme.font.weightSemi,
    minWidth: 60,
    textTransform: 'capitalize',
  },
  temps: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.spacing.sm,
  },
  tempDay: {
    fontSize: theme.font.sizeXl,
    fontWeight: theme.font.weightBold,
  },
  tempNight: {
    fontSize: theme.font.sizeLg,
    opacity: 0.6,
  },
  desc: {
    flex: 1,
    textAlign: 'right',
    textTransform: 'capitalize',
  },
});
