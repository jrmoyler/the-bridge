import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Platform } from 'react-native';
import { ToolCategory } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface CategoryFilterProps {
  activeCategory: ToolCategory | 'all';
  onCategoryChange: (category: ToolCategory | 'all') => void;
  toolCounts: Record<string, number>;
}

const categories: Array<{ label: string; value: ToolCategory | 'all' }> = [
  { label: 'All', value: 'all' },
  { label: 'Image', value: 'Image Generation' },
  { label: 'Writing', value: 'Writing' },
  { label: 'Code', value: 'Code' },
  { label: 'Video', value: 'Video' },
  { label: 'Audio', value: 'Audio' },
  { label: 'Research', value: 'Research' },
  { label: 'Productivity', value: 'Productivity' },
  { label: 'Design', value: 'Design' },
  { label: 'Data', value: 'Data Analysis' },
  { label: 'Marketing', value: 'Marketing' },
  { label: 'Education', value: 'Education' },
  { label: 'Other', value: 'Other' },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * CategoryFilter - Horizontal scrollable category chips
 * 
 * Features:
 * - Smooth category switching with animation
 * - Active category indicator
 * - Tool count badges
 * - Haptic feedback
 * - Organic Tech aesthetic
 */
export function CategoryFilter({ activeCategory, onCategoryChange, toolCounts }: CategoryFilterProps) {
  const colors = useColors();

  const handlePress = (category: ToolCategory | 'all') => {
    if (category !== activeCategory) {
      onCategoryChange(category);
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
  };

  const getTotalCount = () => {
    return Object.values(toolCounts).reduce((sum, count) => sum + count, 0);
  };

  const getCount = (category: ToolCategory | 'all') => {
    if (category === 'all') return getTotalCount();
    return toolCounts[category] || 0;
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((category) => (
        <CategoryChip
          key={category.value}
          label={category.label}
          count={getCount(category.value)}
          isActive={activeCategory === category.value}
          onPress={() => handlePress(category.value)}
          colors={colors}
        />
      ))}
    </ScrollView>
  );
}

interface CategoryChipProps {
  label: string;
  count: number;
  isActive: boolean;
  onPress: () => void;
  colors: ReturnType<typeof useColors>;
}

function CategoryChip({ label, count, isActive, onPress, colors }: CategoryChipProps) {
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
        styles.chip,
        {
          backgroundColor: isActive ? colors.primary : colors.surface,
          borderColor: isActive ? colors.primary : colors.border,
        },
        animatedStyle,
      ]}
    >
      <Text
        style={[
          styles.chipLabel,
          {
            color: isActive ? '#FFFFFF' : colors.foreground,
          },
        ]}
      >
        {label}
      </Text>
      <View
        style={[
          styles.badge,
          {
            backgroundColor: isActive ? 'rgba(255, 255, 255, 0.2)' : colors.background,
          },
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            {
              color: isActive ? '#FFFFFF' : colors.muted,
            },
          ]}
        >
          {count}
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
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 8,
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 28,
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
