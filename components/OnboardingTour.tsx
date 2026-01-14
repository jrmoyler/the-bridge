import React, { useState, useEffect } from 'react';
import { View, Text, Modal, Pressable, StyleSheet, Platform } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';

const ONBOARDING_KEY = '@the_bridge_onboarding_completed';

interface OnboardingStep {
  title: string;
  description: string;
  emoji: string;
}

const steps: OnboardingStep[] = [
  {
    title: 'Welcome to The Bridge',
    description: 'Your gateway to discovering 950+ AI tools. From image generation to code assistance, find the perfect tool for every need.',
    emoji: '🌉',
  },
  {
    title: 'Meet The Concierge',
    description: 'Type what you need—"image generation," "writing assistant," or any AI task. The Concierge instantly filters the library to match your intent.',
    emoji: '🔍',
  },
  {
    title: 'Explore The Vault',
    description: 'Discover premium tools with the gold shimmer effect. Browse by category, tap any card for details, and visit tools with a single tap.',
    emoji: '✨',
  },
];

interface OnboardingTourProps {
  onComplete: () => void;
}

/**
 * OnboardingTour - 3-step guided tour for first-time users
 * 
 * Features:
 * - Semi-transparent overlay with spotlight effect
 * - Step-by-step progression with animations
 * - AsyncStorage persistence (won't show again)
 * - Skip functionality
 * - Organic Tech aesthetic
 */
export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const colors = useColors();
  const [visible, setVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  useEffect(() => {
    if (visible) {
      opacity.value = withDelay(100, withTiming(1, { duration: 300 }));
    }
  }, [visible]);

  const checkOnboardingStatus = async () => {
    try {
      const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
      if (!completed) {
        setVisible(true);
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
    }
  };

  const handleNext = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    handleComplete();
  };

  const handleComplete = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      opacity.value = withTiming(0, { duration: 300 });
      setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 300);
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  };

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  if (!visible) return null;

  const step = steps[currentStep];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleSkip}
    >
      <Animated.View style={[styles.overlay, animatedOverlayStyle]}>
        {/* Semi-transparent backdrop */}
        <View style={styles.backdrop} />

        {/* Content Container */}
        <View style={styles.contentContainer}>
          <Animated.View
            key={currentStep}
            entering={FadeIn.duration(400)}
            exiting={FadeOut.duration(200)}
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
              },
            ]}
          >
            {/* Emoji */}
            <Text style={styles.emoji}>{step.emoji}</Text>

            {/* Title */}
            <Text
              style={[
                styles.title,
                {
                  color: colors.foreground,
                },
              ]}
            >
              {step.title}
            </Text>

            {/* Description */}
            <Text
              style={[
                styles.description,
                {
                  color: colors.muted,
                },
              ]}
            >
              {step.description}
            </Text>

            {/* Progress Indicators */}
            <View style={styles.progressContainer}>
              {steps.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.progressDot,
                    {
                      backgroundColor:
                        index === currentStep ? colors.primary : colors.border,
                    },
                  ]}
                />
              ))}
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              {/* Skip Button */}
              <Pressable
                onPress={handleSkip}
                style={({ pressed }) => [
                  styles.skipButton,
                  {
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.skipButtonText,
                    {
                      color: colors.muted,
                    },
                  ]}
                >
                  Skip
                </Text>
              </Pressable>

              {/* Next/Done Button */}
              <Pressable
                onPress={handleNext}
                style={({ pressed }) => [
                  styles.nextButton,
                  {
                    backgroundColor: colors.primary,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text style={styles.nextButtonText}>
                  {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
                </Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  contentContainer: {
    width: '100%',
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 32,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  skipButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  nextButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});
