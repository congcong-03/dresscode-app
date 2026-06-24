import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';

export default function OutfitsScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View style={{ paddingHorizontal: theme.spacing.xxl, paddingTop: theme.spacing.lg, paddingBottom: theme.spacing.xl }}>
        <Text style={[theme.typography.title, { color: theme.colors.textPrimary, fontFamily: 'ZCOOLKuaiLe' }]}>
          {t('outfits.title')}
        </Text>
      </View>

      {/* Empty state with illustration feel */}
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: theme.spacing.xxxl,
          paddingBottom: 80,
        }}
      >
        {/* Doodle-style illustration */}
        <View
          style={{
            width: 140,
            height: 140,
            borderRadius: theme.radii.xl,
            backgroundColor: theme.colors.surfaceSecondary,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: theme.spacing.xxl,
            borderWidth: 2,
            borderColor: theme.colors.border,
            borderStyle: 'dashed',
          }}
        >
          <Text style={{ fontSize: 56 }}>✨</Text>
        </View>
        <Text
          style={[
            theme.typography.headline,
            { color: theme.colors.textPrimary, textAlign: 'center', marginBottom: theme.spacing.sm },
          ]}
        >
          {t('outfits.emptyTitle')}
        </Text>
        <Text
          style={[
            theme.typography.caption,
            { color: theme.colors.textSecondary, textAlign: 'center', lineHeight: 20 },
          ]}
        >
          {t('outfits.emptySubtitle')}
        </Text>

        {/* Decorative doodle items */}
        <View style={{ flexDirection: 'row', marginTop: theme.spacing.xxxl, gap: theme.spacing.xl }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: theme.colors.accentLight,
              alignItems: 'center',
              justifyContent: 'center',
              transform: [{ rotate: '-10deg' }],
            }}
          >
            <Text style={{ fontSize: 22 }}>👗</Text>
          </View>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: theme.colors.surfaceSecondary,
              alignItems: 'center',
              justifyContent: 'center',
              transform: [{ rotate: '5deg' }],
            }}
          >
            <Text style={{ fontSize: 22 }}>👟</Text>
          </View>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#FFF0E8',
              alignItems: 'center',
              justifyContent: 'center',
              transform: [{ rotate: '-5deg' }],
            }}
          >
            <Text style={{ fontSize: 22 }}>👜</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
