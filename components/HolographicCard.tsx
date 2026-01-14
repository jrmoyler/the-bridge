import React, { useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Tool } from '@/types/tool';
import { ToolCard } from './ToolCard';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

interface HolographicCardProps {
  tool: Tool;
  onPress: (tool: Tool) => void;
  delay?: number;
}

/**
 * HolographicCard - Premium tool card with holographic shimmer effect
 * 
 * Features:
 * - Continuous shimmer animation (2s loop)
 * - Gold shimmer overlay using CSS-compatible approach
 * - Works on both web and mobile
 * - Inherits all ToolCard functionality
 * - Organic Tech premium aesthetic
 */
export function HolographicCard({ tool, onPress, delay = 0 }: HolographicCardProps) {
  const shimmerAnim = useSharedValue(0);

  useEffect(() => {
    // Start continuous shimmer animation
    shimmerAnim.value = withRepeat(
      withTiming(1, { duration: 2000 }),
      -1, // Infinite loop
      false // Don't reverse
    );
  }, []);

  const animatedShimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      shimmerAnim.value,
      [0, 1],
      [-200, 200]
    );

    return {
      transform: [{ translateX }],
    };
  });

  return (
    <View style={styles.container}>
      {/* Base Tool Card */}
      <ToolCard tool={tool} onPress={onPress} delay={delay} />
      
      {/* Holographic Shimmer Overlay - Web Compatible */}
      <View style={styles.shimmerContainer} pointerEvents="none">
        <Animated.View
          style={[
            styles.shimmer,
            animatedShimmerStyle,
            {
              // CSS-compatible gradient using multiple overlapping views
              backgroundColor: 'rgba(212, 175, 55, 0.2)',
              shadowColor: '#FFD700',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
            },
          ]}
        />
        <Animated.View
          style={[
            styles.shimmerHighlight,
            animatedShimmerStyle,
            {
              backgroundColor: 'rgba(255, 215, 0, 0.3)',
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flex: 1,
  },
  shimmerContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    borderRadius: 12,
    pointerEvents: 'none',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: -200,
    bottom: 0,
    width: 150,
    borderRadius: 100,
  },
  shimmerHighlight: {
    position: 'absolute',
    top: 0,
    left: -150,
    bottom: 0,
    width: 100,
    borderRadius: 100,
  },
});
