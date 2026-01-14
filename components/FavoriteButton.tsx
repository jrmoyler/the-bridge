import React from 'react';
import { Pressable, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/use-colors';
import { useFavorites } from '@/lib/favorites-context';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from 'react-native-reanimated';

interface FavoriteButtonProps {
  toolId: string;
  size?: number;
  color?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * FavoriteButton - Heart icon button for toggling favorites
 * 
 * Features:
 * - Animated heart icon with bounce effect
 * - Haptic feedback on toggle
 * - Filled/outlined states
 * - AsyncStorage persistence via FavoritesContext
 */
export function FavoriteButton({ toolId, size = 24, color }: FavoriteButtonProps) {
  const colors = useColors();
  const { isFavorite, toggleFavorite } = useFavorites();
  const scale = useSharedValue(1);
  
  const favorite = isFavorite(toolId);
  const iconColor = color || (favorite ? '#FF6B6B' : colors.muted);

  const handlePress = async () => {
    // Haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    // Animate scale with bounce
    scale.value = withSequence(
      withSpring(1.3, { damping: 8, stiffness: 200 }),
      withSpring(1, { damping: 8, stiffness: 200 })
    );

    // Toggle favorite
    await toggleFavorite(toolId);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[styles.button, animatedStyle]}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Ionicons
        name={favorite ? 'heart' : 'heart-outline'}
        size={size}
        color={iconColor}
      />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 4,
  },
});
