import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { Tool } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

interface ToolCardProps {
  tool: Tool;
  onPress: (tool: Tool) => void;
  delay?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * ToolCard - Minimalist card component for displaying AI tools
 * 
 * Features:
 * - Press animation with scale feedback
 * - Premium badge for premium tools
 * - Category indicator
 * - Organic Tech aesthetic
 */
export function ToolCard({ tool, onPress, delay = 0 }: ToolCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);

  // Entrance animation
  React.useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 }, () => {});
  }, []);

  const handlePressIn = () => {
    scale.value = withTiming(0.97, { duration: 80 });
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <AnimatedPressable
      onPress={() => onPress(tool)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        animatedStyle,
      ]}
    >
      {/* Premium Badge */}
      {tool.isPremium && (
        <View
          style={[
            styles.premiumBadge,
            {
              backgroundColor: colors.premium,
            },
          ]}
        >
          <Text style={styles.premiumText}>★</Text>
        </View>
      )}

      {/* Tool Name */}
      <Text
        style={[
          styles.name,
          {
            color: colors.foreground,
          },
        ]}
        numberOfLines={2}
      >
        {tool.name}
      </Text>

      {/* Category */}
      <Text
        style={[
          styles.category,
          {
            color: colors.muted,
          },
        ]}
        numberOfLines={1}
      >
        {tool.category}
      </Text>

      {/* Description */}
      <Text
        style={[
          styles.description,
          {
            color: colors.muted,
          },
        ]}
        numberOfLines={3}
      >
        {tool.description}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    minHeight: 140,
    position: 'relative',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  premiumBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  category: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  },
});
