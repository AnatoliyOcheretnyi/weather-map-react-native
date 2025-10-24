import React from 'react';
import { StatusBar, ViewStyle, StyleSheet } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '../../theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
};

const SAFE_EDGES: ('top' | 'bottom')[] = ['top', 'bottom'];

export default function Screen({ children, style }: Props) {
  return (
    <SafeAreaView edges={SAFE_EDGES} style={[styles.container, style]}>
      <StatusBar barStyle={theme.statusBar.style} />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
