import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import { useWeatherForecast } from '../hooks';

import { Screen } from '../components/atoms';
import { WeatherSearch } from '../components/molecules';
import { WeatherForecastList } from '../components/organisms';

import { TabScreenProps, TabRoutes } from '../navigation/types/tabs.types';

import { theme } from '../theme';

type Props = TabScreenProps<TabRoutes.WEATHER>;

function WeatherScreen(props: Props) {
  const {
    query,
    setQuery,
    loading,
    error,
    forecast,
    forecastLoading,
    forecastError,
    activeCity,
    isSearchEnabled,
    onSearch,
  } = useWeatherForecast(props);

  return (
    <Screen>
      <View style={styles.container}>
        <WeatherSearch
          query={query}
          onChangeQuery={setQuery}
          onSearch={onSearch}
          loading={loading}
          error={error}
          disabled={!isSearchEnabled}
        />

        <View style={styles.divider} />

        <WeatherForecastList
          city={activeCity}
          forecast={forecast}
          loading={forecastLoading}
          error={forecastError}
        />
      </View>
    </Screen>
  );
}

export default memo(WeatherScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.layout.screenPadding,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.divider,
    marginVertical: theme.spacing.lg,
  },
});
