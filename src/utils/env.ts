import Constants from 'expo-constants';

export function getExtra<T = any>(): T {
  const anyConst: any = Constants;
  return anyConst.expoConfig?.extra || anyConst.manifest?.extra || anyConst.manifest2?.extra || {};
}

export function getEnvValue<K extends string>(key: K): string {
  const extra = getExtra<Record<K, string>>();
  const value = extra[key];
  if (!value) throw new Error(`${key} is not set in app config.`);
  return value;
}
