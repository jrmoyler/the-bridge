import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Platform } from 'react-native';
import { FilterType } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: { label: string; value: FilterType; icon: string }[] = [
  { label: 'All Tools', value: 'all', icon: '🌐' },
  { label: 'Core Library', value: 'core', icon: '📚' },
  { label: 'Premium Vault', value: 'premium', icon: '✦' },
  { label: 'Favorites', value: 'favorites', icon: '❤️' },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * FilterTabs - Horizontal scrollable tabs for filtering tools
 * 
 * Features:
 * - Smooth tab switching with animation
 * - Active tab indicator
 * - Haptic feedback
 * - Organic Tech aesthetic
 */
export function FilterTabs({ activeFilter, onFilterChange }: FilterTabsProps) {
  const colors = useColors();

  const handlePress = (filter: FilterType) => {
    if (filter !== activeFilter) {
      onFilterChange(filter);
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
    }
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {filters.map((filter) => (
        <TabButton
          key={filter.value}
          label={filter.label}
          icon={filter.icon}
          isActive={activeFilter === filter.value}
          onPress={() => handlePress(filter.value)}
          colors={colors}
        />
      ))}
    </ScrollView>
  );
}

interface TabButtonProps {
  label: string;
  icon: string;
  isActive: boolean;
  onPress: () => void;
  colors: ReturnType<typeof useColors>;
}

function TabButton({ label, icon, isActive, onPress, colors }: TabButtonProps) {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withTiming(0.95, { duration: 80 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 80 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.tab,
        {
          backgroundColor: isActive ? colors.primary : colors.surface,
          borderColor: isActive ? colors.primary : colors.border,
        },
        animatedStyle,
      ]}
    >
      <View style={styles.tabContent}>
        <Text style={styles.tabIcon}>{icon}</Text>
        <Text
          style={[
            styles.tabText,
            {
              color: isActive ? '#FFFFFF' : colors.foreground,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 4,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  tabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tabIcon: {
    fontSize: 16,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
