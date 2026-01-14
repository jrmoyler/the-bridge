import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform, Modal } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import * as Haptics from 'expo-haptics';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
} from 'react-native-reanimated';

export type SortOption = 'default' | 'a-z' | 'z-a' | 'popular' | 'recent';

interface SortMenuProps {
  visible: boolean;
  activeSortOption: SortOption;
  onSortChange: (option: SortOption) => void;
  onClose: () => void;
}

const sortOptions: Array<{ label: string; value: SortOption; description: string }> = [
  { label: 'Default', value: 'default', description: 'Original order' },
  { label: 'A → Z', value: 'a-z', description: 'Alphabetical' },
  { label: 'Z → A', value: 'z-a', description: 'Reverse alphabetical' },
  { label: 'Most Popular', value: 'popular', description: 'By popularity' },
  { label: 'Recently Added', value: 'recent', description: 'Newest first' },
];

/**
 * SortMenu - Bottom sheet for sorting options
 * 
 * Features:
 * - Smooth slide-in animation
 * - Haptic feedback on selection
 * - Active state indication
 * - Backdrop dismiss
 */
export function SortMenu({ visible, activeSortOption, onSortChange, onClose }: SortMenuProps) {
  const colors = useColors();

  const handleOptionPress = (option: SortOption) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onSortChange(option);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={styles.backdrop}
        onPress={onClose}
      >
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          style={[styles.backdropOverlay, { backgroundColor: 'rgba(0, 0, 0, 0.5)' }]}
        />
      </Pressable>

      <Animated.View
        entering={SlideInDown.duration(300).springify().damping(20)}
        exiting={SlideOutDown.duration(250)}
        style={[
          styles.menuContainer,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.handle, { backgroundColor: colors.muted }]} />
          <Text style={[styles.title, { color: colors.foreground }]}>Sort By</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {sortOptions.map((option) => {
            const isActive = activeSortOption === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => handleOptionPress(option.value)}
                style={({ pressed }) => [
                  styles.option,
                  {
                    backgroundColor: isActive
                      ? `${colors.primary}15`
                      : pressed
                      ? `${colors.foreground}05`
                      : 'transparent',
                    borderColor: isActive ? colors.primary : colors.border,
                  },
                ]}
              >
                <View style={styles.optionContent}>
                  <Text
                    style={[
                      styles.optionLabel,
                      {
                        color: isActive ? colors.primary : colors.foreground,
                        fontWeight: isActive ? '600' : '500',
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text style={[styles.optionDescription, { color: colors.muted }]}>
                    {option.description}
                  </Text>
                </View>
                {isActive && (
                  <View style={[styles.checkmark, { backgroundColor: colors.primary }]}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Cancel Button */}
        <Pressable
          onPress={onClose}
          style={({ pressed }) => [
            styles.cancelButton,
            {
              backgroundColor: pressed ? `${colors.foreground}05` : 'transparent',
            },
          ]}
        >
          <Text style={[styles.cancelText, { color: colors.muted }]}>Cancel</Text>
        </Pressable>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  backdropOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  menuContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
  },
  header: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 16,
    paddingHorizontal: 24,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  optionsContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 16,
    letterSpacing: 0.2,
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 13,
    letterSpacing: 0.1,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  cancelButton: {
    marginTop: 16,
    marginHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
