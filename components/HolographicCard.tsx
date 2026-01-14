import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Tool } from '@/types/tool';
import { ToolCard } from './ToolCard';
import { LinearGradient } from 'react-native-linear-gradient';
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

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

/**
 * HolographicCard - Premium tool card with holographic shimmer effect
 * 
 * Features:
 * - Continuous gradient animation (2s loop)
 * - Gold shimmer overlay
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

  const animatedGradientStyle = useAnimatedStyle(() => {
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
      
      {/* Holographic Shimmer Overlay */}
      <View style={styles.shimmerContainer} pointerEvents="none">
        <AnimatedLinearGradient
          colors={[
            'rgba(212, 175, 55, 0)',
            'rgba(212, 175, 55, 0.3)',
            'rgba(255, 215, 0, 0.5)',
            'rgba(212, 175, 55, 0.3)',
            'rgba(212, 175, 55, 0)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.shimmer, animatedGradientStyle]}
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
    right: -200,
    bottom: 0,
    width: 400,
  },
});
