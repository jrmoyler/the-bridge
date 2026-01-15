import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Platform, Pressable, Text } from 'react-native';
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
 * - Clear button when text is entered
 * - Animated focus state with subtle glow
 * - Haptic feedback on interaction
 * - Organic Tech aesthetic
 * - Search icon that changes based on state
 */
export function SearchBar({ onSearch, placeholder = '🔍 Ask the Concierge anything...' }: SearchBarProps) {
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

  const handleClear = () => {
    setQuery('');
    onSearch('');
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const animatedContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(focusAnim.value, [0, 1], [1, 1.01]);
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
      {/* Search Icon */}
      <Text style={styles.searchIcon}>
        {query.length > 0 ? '✨' : '🔍'}
      </Text>
      
      {/* Text Input */}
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
      
      {/* Clear Button */}
      {query.length > 0 && (
        <Pressable
          onPress={handleClear}
          style={({ pressed }) => [
            styles.clearButton,
            {
              backgroundColor: colors.border,
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          <Text style={styles.clearIcon}>×</Text>
        </Pressable>
      )}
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
  searchIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  clearIcon: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
    lineHeight: 20,
  },
});
