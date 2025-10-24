import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { MapScreen, WeatherScreen } from '../screens';

import { TabRoutes, RootTabParamList } from './types/tabs.types';
import { getThemedIconSize } from '../utils';

import { theme } from '../theme';

const Tab = createBottomTabNavigator<RootTabParamList>();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen
        name={TabRoutes.MAP}
        component={MapScreen}
        options={{
          title: 'Map',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons
              name={focused ? 'map' : 'map-outline'}
              color={color}
              size={getThemedIconSize(size, focused)}
            />
          ),
        }}
      />
      <Tab.Screen
        name={TabRoutes.WEATHER}
        component={WeatherScreen}
        options={{
          title: 'Weather',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons
              name={focused ? 'weather-sunny' : 'weather-partly-cloudy'}
              color={color}
              size={getThemedIconSize(size, focused)}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default memo(Tabs);

const styles = StyleSheet.create({
  tabBar: {
    height: theme.tabBar.height,
    paddingBottom: theme.tabBar.paddingBottom,
    paddingTop: theme.tabBar.paddingTop,
  },
  label: {
    fontSize: theme.tabBar.labelSize,
    fontWeight: theme.tabBar.labelWeight,
  },
});

const tabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: theme.colors.primary,
  tabBarInactiveTintColor: theme.colors.tabInactive,
  tabBarStyle: styles.tabBar,
  tabBarLabelStyle: styles.label,
};
