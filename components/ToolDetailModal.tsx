import React from 'react';
import { View, Text, Modal, Pressable, StyleSheet, Linking, Platform } from 'react-native';
import { Tool } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import { FavoriteButton } from './FavoriteButton';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

interface ToolDetailModalProps {
  tool: Tool | null;
  visible: boolean;
  onClose: () => void;
}

/**
 * ToolDetailModal - Bottom sheet modal for tool details
 * 
 * Features:
 * - Swipe-to-dismiss gesture
 * - Spring animation on open
 * - External link handling
 * - Premium badge display
 * - Organic Tech aesthetic
 */
export function ToolDetailModal({ tool, visible, onClose }: ToolDetailModalProps) {
  const colors = useColors();
  const translateY = useSharedValue(1000);
  const backdropOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, { damping: 20, stiffness: 90 });
      backdropOpacity.value = withTiming(1, { duration: 250 });
    } else {
      translateY.value = withTiming(1000, { duration: 250 });
      backdropOpacity.value = withTiming(0, { duration: 250 });
    }
  }, [visible]);

  const handleVisitTool = async () => {
    if (tool?.url) {
      await Linking.openURL(tool.url);
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
  };

  const handleClose = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onClose();
  };

  // Swipe down to dismiss gesture
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd((event) => {
      if (event.translationY > 150) {
        translateY.value = withTiming(1000, { duration: 250 });
        runOnJS(onClose)();
      } else {
        translateY.value = withSpring(0, { damping: 20, stiffness: 90 });
      }
    });

  const animatedModalStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const animatedBackdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  if (!tool) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        {/* Backdrop */}
        <Animated.View style={[styles.backdrop, animatedBackdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        </Animated.View>

        {/* Modal Content */}
        <GestureDetector gesture={panGesture}>
          <Animated.View
            style={[
              styles.modal,
              {
                backgroundColor: colors.surface,
              },
              animatedModalStyle,
            ]}
          >
            {/* Drag Handle */}
            <View
              style={[
                styles.dragHandle,
                {
                  backgroundColor: colors.border,
                },
              ]}
            />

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
                <Text style={styles.premiumText}>★ PREMIUM</Text>
              </View>
            )}

            {/* Tool Name with Favorite Button */}
            <View style={styles.nameContainer}>
              <Text
                style={[
                  styles.name,
                  {
                    color: colors.foreground,
                  },
                ]}
              >
                {tool.name}
              </Text>
              <FavoriteButton toolId={tool.id} size={28} />
            </View>

            {/* Category */}
            <Text
              style={[
                styles.category,
                {
                  color: colors.muted,
                },
              ]}
            >
              {tool.category} • {tool.type.toUpperCase()}
            </Text>

            {/* Description */}
            <Text
              style={[
                styles.description,
                {
                  color: colors.foreground,
                },
              ]}
            >
              {tool.description}
            </Text>

            {/* Visit Button */}
            <Pressable
              onPress={handleVisitTool}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={styles.buttonText}>Open Tool →</Text>
            </Pressable>

            {/* Close Button */}
            <Pressable
              onPress={handleClose}
              style={({ pressed }) => [
                styles.closeButton,
                {
                  opacity: pressed ? 0.6 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.closeButtonText,
                  {
                    color: colors.muted,
                  },
                ]}
              >
                Close
              </Text>
            </Pressable>
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modal: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    minHeight: 400,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  premiumBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
  },
  premiumText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 12,
  },
  name: {
    flex: 1,
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  category: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 32,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  closeButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
