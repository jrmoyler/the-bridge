import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform, Linking, TouchableOpacity } from 'react-native';
import { Tool } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import { FavoriteButton } from './FavoriteButton';
import { LogoImage } from './LogoImage';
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
 * - Favorite button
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

      {/* Content */}
      <View style={styles.content}>
        {/* Logo and Header */}
        <View style={styles.topSection}>
          {/* Tool Logo */}
          <LogoImage logo={tool.logo || '🔧'} size={48} fallbackEmoji="🔧" />
          
          {/* Header with Title and Favorite Button */}
          <View style={styles.header}>
            <Text
              style={[
                styles.title,
                {
                  color: colors.foreground,
                },
              ]}
              numberOfLines={2}
            >
              {tool.name}
            </Text>
            <View style={styles.favoriteContainer}>
              <FavoriteButton toolId={tool.id} size={20} />
            </View>
          </View>
        </View>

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

        {/* Open Tool Button */}
        <TouchableOpacity
          style={[
            styles.openButton,
            {
              backgroundColor: colors.primary,
            },
          ]}
          onPress={(e) => {
            e.stopPropagation();
            Linking.openURL(tool.url);
            if (Platform.OS !== 'web') {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
          }}
          activeOpacity={0.8}
        >
          <Text style={styles.openButtonText}>Open Tool →</Text>
        </TouchableOpacity>
      </View>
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
    zIndex: 1,
  },
  premiumText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 8,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  logo: {
    fontSize: 28,
  },
  header: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  favoriteContainer: {
    marginTop: -4,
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
    marginBottom: 12,
  },
  openButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  openButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
