import type { RouteProp } from '@react-navigation/native';
import type { BottomTabNavigationProp, BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export enum TabRoutes {
  MAP = 'Map',
  WEATHER = 'Weather',
}

export type RootTabParamList = {
  [TabRoutes.MAP]: undefined;
  [TabRoutes.WEATHER]: { city?: string; lat?: number; lon?: number } | undefined;
};

export type TabNavigation<T extends keyof RootTabParamList> = BottomTabNavigationProp<
  RootTabParamList,
  T
>;

export type TabRoute<T extends keyof RootTabParamList> = RouteProp<RootTabParamList, T>;

export type TabScreenProps<T extends keyof RootTabParamList> = BottomTabScreenProps<
  RootTabParamList,
  T
>;
