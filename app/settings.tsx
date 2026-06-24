import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/providers/ThemeProvider';
import { useAuth } from '../src/providers/AuthProvider';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../src/store/useAppStore';
import { Card } from '../src/components/ui/Card';
import { Button } from '../src/components/ui/Button';
import { AnimatedPressable } from '../src/components/ui/AnimatedPressable';
import { ThemeName, themes } from '../src/theme';

const THEME_OPTIONS: { key: ThemeName; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'warm', icon: 'cafe-outline' },
  { key: 'white', icon: 'sunny-outline' },
  { key: 'dark', icon: 'moon-outline' },
  { key: 'pink', icon: 'heart-outline' },
];

export default function SettingsScreen() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const { signOut, user } = useAuth();
  const { setTheme, setLanguage, language } = useAppStore();

  const handleSignOut = () => {
    Alert.alert(t('auth.signOut'), t('auth.signOutConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('auth.signOut'), style: 'destructive', onPress: () => signOut() },
    ]);
  };

  const toggleLanguage = () => {
    const newLang = language === 'zh' ? 'en' : 'zh';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: theme.spacing.lg }}>
        {/* Profile */}
        <Card style={{ marginBottom: theme.spacing.xl }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: theme.radii.lg,
                backgroundColor: theme.colors.accentLight,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: theme.spacing.lg,
              }}
            >
              <Text style={{ fontSize: 24 }}>👤</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[theme.typography.body, { fontWeight: '700', color: theme.colors.textPrimary }]}>
                {user?.email?.split('@')[0] ?? '用户'}
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                {user?.email}
              </Text>
            </View>
          </View>
        </Card>

        {/* Theme */}
        <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginBottom: theme.spacing.md, marginLeft: theme.spacing.xs, textTransform: 'uppercase' }]}>
          {t('settings.theme')}
        </Text>
        <View style={{ flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.xl }}>
          {THEME_OPTIONS.map((opt) => {
            const isActive = useAppStore.getState().theme === opt.key;
            return (
              <AnimatedPressable
                key={opt.key}
                onPress={() => setTheme(opt.key)}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  paddingVertical: theme.spacing.lg,
                  borderRadius: theme.radii.lg,
                  backgroundColor: isActive ? themes[opt.key].colors.accentLight : theme.colors.card,
                  borderWidth: 2,
                  borderColor: isActive ? themes[opt.key].colors.accentDark : theme.colors.borderLight,
                }}
              >
                <Ionicons
                  name={opt.icon}
                  size={22}
                  color={isActive ? themes[opt.key].colors.accentDark : theme.colors.textTertiary}
                />
                <Text
                  style={{
                    fontSize: 11,
                    marginTop: 6,
                    color: isActive ? themes[opt.key].colors.textPrimary : theme.colors.textSecondary,
                    fontWeight: isActive ? '700' : '500',
                  }}
                >
                  {themes[opt.key].displayNameZh}
                </Text>
              </AnimatedPressable>
            );
          })}
        </View>

        {/* Language */}
        <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginBottom: theme.spacing.md, marginLeft: theme.spacing.xs, textTransform: 'uppercase' }]}>
          {t('settings.language')}
        </Text>
        <Card style={{ marginBottom: theme.spacing.xl }}>
          <AnimatedPressable
            onPress={toggleLanguage}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
              <Ionicons name="language-outline" size={20} color={theme.colors.textSecondary} />
              <Text style={[theme.typography.body, { color: theme.colors.textPrimary, fontWeight: '600' }]}>
                {language === 'zh' ? '中文' : 'English'}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: theme.spacing.sm,
              }}
            >
              <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
                {language === 'zh' ? '切换为 English' : 'Switch to 中文'}
              </Text>
              <Ionicons name="swap-horizontal" size={16} color={theme.colors.accentDark} />
            </View>
          </AnimatedPressable>
        </Card>

        {/* Sign Out */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <Button
            title={t('auth.signOut')}
            onPress={handleSignOut}
            variant="secondary"
            fullWidth
          />
        </View>

        {/* Version */}
        <Text
          style={[
            theme.typography.caption,
            { color: theme.colors.textTertiary, textAlign: 'center', marginTop: theme.spacing.xxxl },
          ]}
        >
          {t('settings.version')} 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
