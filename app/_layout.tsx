import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { View, ActivityIndicator } from 'react-native';
import Toast from 'react-native-toast-message';

import { ThemeProvider } from '../src/providers/ThemeProvider';
import { I18nProvider } from '../src/providers/I18nProvider';
import { AuthProvider, useAuth } from '../src/providers/AuthProvider';
import { QueryProvider } from '../src/providers/QueryProvider';
import '../src/i18n';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <QueryProvider>
      <I18nProvider>
        <ThemeProvider>
          <AuthProvider>
            <RootNavigator />
            <Toast />
          </AuthProvider>
        </ThemeProvider>
      </I18nProvider>
    </QueryProvider>
  );
}

function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
        <ActivityIndicator size="large" color="#6B9BD2" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {session ? (
        <>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="item/[id]"
            options={{
              headerShown: true,
              headerTitle: '',
              headerBackTitle: '返回',
              headerTransparent: true,
              headerTintColor: '#1A1A1A',
            }}
          />
          <Stack.Screen
            name="add-item"
            options={{
              presentation: 'modal',
              headerShown: true,
              headerTitle: '添加单品',
              headerTintColor: '#1A1A1A',
            }}
          />
          <Stack.Screen
            name="edit-item/[id]"
            options={{
              headerShown: true,
              headerTitle: '编辑单品',
              headerBackTitle: '返回',
              headerTintColor: '#1A1A1A',
            }}
          />
          <Stack.Screen
            name="settings"
            options={{
              headerShown: true,
              headerTitle: '设置',
              headerBackTitle: '返回',
              headerTintColor: '#1A1A1A',
            }}
          />
        </>
      ) : (
        <Stack.Screen name="(auth)" />
      )}
    </Stack>
  );
}
