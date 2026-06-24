import React from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';

const AnimatedPressableComponent = Animated.createAnimatedComponent(Pressable);

interface AnimatedPressableProps extends PressableProps {
  scale?: number;
  children: React.ReactNode;
}

export function AnimatedPressable({
  scale = 0.96,
  children,
  style,
  onPressIn,
  onPressOut,
  ...props
}: AnimatedPressableProps) {
  const pressed = useSharedValue(false);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(pressed.value ? scale : 1, { damping: 15, stiffness: 300 }) }],
    opacity: withSpring(pressed.value ? 0.85 : 1),
  }));

  return (
    <AnimatedPressableComponent
      {...props}
      onPressIn={(e) => {
        pressed.value = true;
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = false;
        onPressOut?.(e);
      }}
      style={[animatedStyle, style as any]}
    >
      {children}
    </AnimatedPressableComponent>
  );
}
