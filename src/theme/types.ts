import { TextStyle } from 'react-native';

export type ThemeName = 'warm' | 'white' | 'dark' | 'pink';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceSecondary: string;
  card: string;
  cardTranslucent: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  success: string;
  warning: string;
  error: string;
  border: string;
  borderLight: string;
  tabBar: string;
  tabBarBorder: string;
  blurTint: 'light' | 'dark' | 'default';
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
}

export interface ThemeTypography {
  title: TextStyle;
  headline: TextStyle;
  subtitle: TextStyle;
  body: TextStyle;
  caption: TextStyle;
  label: TextStyle;
  price: TextStyle;
  statNumber: TextStyle;
}

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface ThemeShadows {
  card: ShadowStyle;
  elevated: ShadowStyle;
}

export interface ThemeRadii {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
}

export interface Theme {
  name: ThemeName;
  displayName: string;
  displayNameZh: string;
  colors: ThemeColors;
  spacing: ThemeSpacing;
  typography: ThemeTypography;
  shadows: ThemeShadows;
  radii: ThemeRadii;
  iconStyle: 'linear' | 'filled';
}
