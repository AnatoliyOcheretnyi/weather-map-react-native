import React, { memo, useCallback } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet } from 'react-native';

import type { DailyForecast } from '../../services';

import { WeatherForecastItem } from '../molecules';

import { theme } from '../../theme';
import { texts } from '../../texts';

type Props = {
  city?: string;
  forecast: DailyForecast[];
  loading: boolean;
  error?: string | null;
};

function WeatherForecastList({ city, forecast, loading, error }: Props) {
  const renderItem = useCallback(
    ({ item }: { item: DailyForecast }) => <WeatherForecastItem item={item} />,
    [],
  );

  const keyExtractor = useCallback(
    (item: DailyForecast, index: number) => `${item.date}-${index}`,
    [],
  );

  const ListEmptyComponent = useCallback(() => {
    if (!loading && !error) {
      return <Text style={styles.placeholder}>{texts.forecast.placeholder}</Text>;
    }
    return null;
  }, [loading, error]);

  return (
    <View style={styles.container}>
      {city ? <Text style={styles.title}>{texts.forecast.title(city)}</Text> : null}

      {loading && <ActivityIndicator style={styles.loader} />}
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={forecast}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />
    </View>
  );
}

export default memo(WeatherForecastList);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: theme.font.sizeLg,
    fontWeight: theme.font.weightSemi,
    marginBottom: theme.spacing.sm,
  },
  loader: {
    marginTop: theme.spacing.md,
  },
  error: {
    color: theme.colors.error,
    marginTop: theme.spacing.sm,
  },
  list: {
    flex: 1,
    alignSelf: 'stretch',
  },
  listContent: {
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  placeholder: {
    opacity: 0.6,
    marginTop: theme.spacing.sm,
  },
});
