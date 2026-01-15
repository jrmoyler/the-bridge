import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import { useColors } from '@/hooks/use-colors';

interface LogoImageProps {
  logo: string;
  size?: number;
  fallbackEmoji?: string;
}

/**
 * LogoImage - Smart logo component with loading states and fallbacks
 * 
 * Features:
 * - Loads real brand logos from URLs
 * - Shows loading placeholder while image loads
 * - Falls back to emoji if URL fails to load
 * - Automatic caching with expo-image
 * - Smooth transitions
 */
export function LogoImage({ logo, size = 48, fallbackEmoji = '🔧' }: LogoImageProps) {
  const colors = useColors();
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if logo is a URL or emoji
  const isUrl = logo.startsWith('http://') || logo.startsWith('https://');
  const shouldShowImage = isUrl && !imageError;

  const handleError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          backgroundColor: colors.background,
        },
      ]}
    >
      {shouldShowImage ? (
        <>
          {/* Loading placeholder */}
          {isLoading && (
            <View style={[styles.placeholder, { backgroundColor: colors.border }]}>
              <Text style={styles.placeholderText}>...</Text>
            </View>
          )}
          
          {/* Real logo image */}
          <Image
            source={{ uri: logo }}
            style={[
              styles.image,
              {
                width: size,
                height: size,
                opacity: isLoading ? 0 : 1,
              },
            ]}
            contentFit="contain"
            transition={200}
            onError={handleError}
            onLoad={handleLoad}
            cachePolicy="memory-disk"
          />
        </>
      ) : (
        /* Fallback emoji */
        <Text style={[styles.emoji, { fontSize: size * 0.6 }]}>
          {isUrl ? fallbackEmoji : logo}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  placeholderText: {
    fontSize: 12,
    opacity: 0.5,
  },
  emoji: {
    textAlign: 'center',
  },
});
