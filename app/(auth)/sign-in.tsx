import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useAuth } from '../../src/providers/AuthProvider';
import { useTranslation } from 'react-i18next';
import { Button } from '../../src/components/ui/Button';
import Toast from 'react-native-toast-message';

export default function SignInScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { signIn } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) return;
    setLoading(true);
    const { error } = await signIn(email.trim(), password);
    setLoading(false);
    if (error) {
      Toast.show({ type: 'error', text1: error, position: 'top' });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View
            style={{
              flex: 1,
              paddingHorizontal: theme.spacing.xxxl,
              justifyContent: 'center',
            }}
          >
            {/* Logo / Title */}
            <View style={{ alignItems: 'center', marginBottom: theme.spacing.xxxl * 2 }}>
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  backgroundColor: theme.colors.accentLight,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: theme.spacing.xl,
                }}
              >
                <Text style={{ fontSize: 36 }}>👗</Text>
              </View>
              <Text style={[theme.typography.title, { color: theme.colors.textPrimary, marginBottom: theme.spacing.xs }]}>
                {t('appName')}
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                {t('slogan')}
              </Text>
            </View>

            {/* Form */}
            <View style={{ gap: theme.spacing.lg }}>
              <View>
                <Text
                  style={[
                    theme.typography.caption,
                    { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' },
                  ]}
                >
                  {t('auth.email')}
                </Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder={t('auth.emailPlaceholder')}
                  placeholderTextColor={theme.colors.textTertiary}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.radii.md,
                    paddingHorizontal: theme.spacing.lg,
                    paddingVertical: theme.spacing.md + 2,
                    fontSize: 16,
                    color: theme.colors.textPrimary,
                    borderWidth: 0.5,
                    borderColor: theme.colors.borderLight,
                  }}
                />
              </View>

              <View>
                <Text
                  style={[
                    theme.typography.caption,
                    { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' },
                  ]}
                >
                  {t('auth.password')}
                </Text>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder={t('auth.passwordPlaceholder')}
                  placeholderTextColor={theme.colors.textTertiary}
                  secureTextEntry
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.radii.md,
                    paddingHorizontal: theme.spacing.lg,
                    paddingVertical: theme.spacing.md + 2,
                    fontSize: 16,
                    color: theme.colors.textPrimary,
                    borderWidth: 0.5,
                    borderColor: theme.colors.borderLight,
                  }}
                />
              </View>
            </View>

            {/* Sign In Button */}
            <View style={{ marginTop: theme.spacing.xxxl }}>
              <Button
                title={t('auth.signInButton')}
                onPress={handleSignIn}
                fullWidth
                size="lg"
                loading={loading}
                disabled={!email.trim() || !password.trim()}
              />
            </View>

            {/* Sign Up Link */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: theme.spacing.xxl,
                gap: 4,
              }}
            >
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                {t('auth.noAccount')}
              </Text>
              <Text
                style={[theme.typography.caption, { color: theme.colors.accent, fontWeight: '600' }]}
                onPress={() => router.push('/sign-up')}
              >
                {t('auth.signUpButton')}
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
