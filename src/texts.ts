/**
 * Centralized app texts.
 * This file imitates localization (i18n) —
 * all UI strings are stored here to keep them consistent
 * and easily reusable across components.
 */
export const texts = {
  tooltip: {
    loading: 'Fetching data…',
    unknownPlace: 'Unknown place',
    hint: 'Tap for forecast →',
  },
  search: {
    title: 'Weather search',
    placeholder: 'Enter city',
    button: 'Search',
  },
  forecast: {
    title: (city: string) => `Forecast for ${city}`,
    placeholder: 'Select a city on the map or find it via search',
  },
  weatherError: {
    notFound: 'Nothing found',
    forecastFailed: 'Failed to load forecast',
    searchError: 'Search error',
  },
};
