import React, { memo } from 'react';
import { View, TextInput, Text, ActivityIndicator, StyleSheet, Pressable } from 'react-native';
import { theme } from '../../theme';
import { texts } from '../../texts';

type Props = {
  query: string;
  onChangeQuery: (text: string) => void;
  onSearch: () => void;
  loading: boolean;
  error?: string | null;
  disabled?: boolean;
};

function WeatherSearch({ query, onChangeQuery, onSearch, loading, error, disabled }: Props) {
  const isDisabled = disabled || loading || query.trim() === '';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{texts.search.title}</Text>

      <TextInput
        placeholder={texts.search.placeholder}
        value={query}
        onChangeText={onChangeQuery}
        style={styles.input}
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={onSearch}
      />

      <Pressable
        onPress={onSearch}
        disabled={isDisabled}
        style={[styles.button, isDisabled ? styles.buttonDisabled : null]}
      >
        {loading ? (
          <ActivityIndicator color={theme.colors.white} />
        ) : (
          <Text style={styles.buttonText}>{texts.search.button}</Text>
        )}
      </Pressable>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export default memo(WeatherSearch);

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.font.sizeXl,
    fontWeight: theme.font.weightSemi,
    marginBottom: theme.spacing.md,
  },
  input: {
    borderWidth: theme.layout.borderWidthThin,
    borderColor: theme.colors.inputBorder,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  button: {
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: theme.font.weightBold,
  },
  error: {
    color: theme.colors.error,
    marginTop: theme.spacing.sm,
  },
});
