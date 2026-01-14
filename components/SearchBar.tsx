import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

/**
 * The Concierge - A sophisticated search bar with fuzzy search capabilities
 * 
 * Features:
 * - Real-time search with debouncing
 * - Animated focus state with subtle glow
 * - Haptic feedback on interaction
 * - Organic Tech aesthetic
 */
export function SearchBar({ onSearch, placeholder = 'Ask the Concierge...' }: SearchBarProps) {
  const colors = useColors();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const focusAnim = useSharedValue(0);

  // Debounce search to avoid excessive filtering
  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(query);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query, onSearch]);

  const handleFocus = () => {
    setIsFocused(true);
    focusAnim.value = withTiming(1, { duration: 250 });
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    focusAnim.value = withTiming(0, { duration: 250 });
  };

  const animatedContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(focusAnim.value, [0, 1], [1, 1.02]);
    const borderOpacity = interpolate(focusAnim.value, [0, 1], [0.3, 1]);
    
    return {
      transform: [{ scale }],
      borderColor: `rgba(107, 142, 127, ${borderOpacity})`,
    };
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          shadowColor: colors.primary,
        },
        animatedContainerStyle,
      ]}
    >
      <IconSymbol
        name="house.fill"
        size={20}
        color={isFocused ? colors.primary : colors.muted}
        style={styles.icon}
      />
      <TextInput
        value={query}
        onChangeText={setQuery}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={[
          styles.input,
          {
            color: colors.foreground,
          },
        ]}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
