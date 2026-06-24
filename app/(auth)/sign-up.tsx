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

export default function SignUpScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { signUp } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) return;
    if (password.length < 6) {
      Toast.show({ type: 'error', text1: t('auth.passwordMinLength'), position: 'top' });
      return;
    }
    if (password !== confirmPassword) {
      Toast.show({ type: 'error', text1: t('auth.passwordsNotMatch'), position: 'top' });
      return;
    }

    setLoading(true);
    const { error } = await signUp(email.trim(), password);
    setLoading(false);
    if (error) {
      Toast.show({ type: 'error', text1: error, position: 'top' });
    } else {
      Toast.show({ type: 'success', text1: '注册成功！请登录。', position: 'top' });
      router.back();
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
                <Text style={{ fontSize: 36 }}>✨</Text>
              </View>
              <Text style={[theme.typography.title, { color: theme.colors.textPrimary, marginBottom: theme.spacing.xs }]}>
                {t('auth.signUp')}
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                创建你的专属衣橱
              </Text>
            </View>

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

              <View>
                <Text
                  style={[
                    theme.typography.caption,
                    { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' },
                  ]}
                >
                  {t('auth.confirmPassword')}
                </Text>
                <TextInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder={t('auth.confirmPassword')}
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

            <View style={{ marginTop: theme.spacing.xxxl }}>
              <Button
                title={t('auth.signUpButton')}
                onPress={handleSignUp}
                fullWidth
                size="lg"
                loading={loading}
                disabled={!email.trim() || !password.trim() || !confirmPassword.trim()}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: theme.spacing.xxl,
                gap: 4,
              }}
            >
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                {t('auth.hasAccount')}
              </Text>
              <Text
                style={[theme.typography.caption, { color: theme.colors.accent, fontWeight: '600' }]}
                onPress={() => router.back()}
              >
                {t('auth.signInButton')}
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
