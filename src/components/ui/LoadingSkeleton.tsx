import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
}

function SkeletonBox({ width = '100%', height = 16, borderRadius = 6 }: SkeletonProps) {
  const theme = useTheme();
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 1000, easing: Easing.ease }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: theme.colors.surfaceSecondary,
        },
        animatedStyle,
      ]}
    />
  );
}

export function ClothingCardSkeleton() {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        borderRadius: theme.radii.lg,
        overflow: 'hidden',
        backgroundColor: theme.colors.card,
      }}
    >
      <SkeletonBox height={160} borderRadius={0} />
      <View style={{ padding: theme.spacing.sm, gap: theme.spacing.xs }}>
        <SkeletonBox height={14} width="70%" />
        <SkeletonBox height={12} width="40%" />
      </View>
    </View>
  );
}

export function StatCardSkeleton() {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.card,
        borderRadius: theme.radii.lg,
        padding: theme.spacing.lg,
        gap: theme.spacing.sm,
      }}
    >
      <SkeletonBox height={24} width={24} borderRadius={6} />
      <SkeletonBox height={28} width="60%" />
      <SkeletonBox height={12} width="40%" />
    </View>
  );
}
