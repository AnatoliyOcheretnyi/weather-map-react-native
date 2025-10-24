import { Platform } from 'react-native';

export const IS_ANDROID = Platform.OS === 'android';

export const DEFAULT_MAP_REGION = {
  latitude: 50.4501,
  longitude: 30.5234,
  latitudeDelta: 0.5,
  longitudeDelta: 0.5,
};
