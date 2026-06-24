import { Theme } from './types';

export const warmTheme: Theme = {
  name: 'warm',
  displayName: '暖棕',
  displayNameZh: '暖棕',
  colors: {
    // ── 米色/奶油色复古纸张背景 ──
    background: '#FAF3E6',
    surface: '#F5EDDE',
    surfaceSecondary: '#EDE3D0',
    // ── 卡片 ──
    card: '#FFFCF5',
    cardTranslucent: 'rgba(255,252,245,0.88)',
    // ── 深褐色文字 ──
    textPrimary: '#5C3D2E',
    textSecondary: '#8B7250',
    textTertiary: '#B8A080',
    textInverse: '#FFFCF5',
    // ── 浅蓝点缀色 ──
    accent: '#8BB4C8',
    accentLight: '#E0EEF3',
    accentDark: '#6A94A8',
    // ── 低饱和红 / 奶油黄 ──
    success: '#7BA878',
    warning: '#E8C860',
    error: '#D4956A',
    // ── 暖褐色边框 ──
    border: '#D4C4A0',
    borderLight: '#E8DDC8',
    // ── Tab Bar ──
    tabBar: 'rgba(250,243,230,0.95)',
    tabBarBorder: 'rgba(196,168,130,0.3)',
    blurTint: 'light',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 14,
    lg: 18,
    xl: 22,
    xxl: 28,
    xxxl: 36,
  },
  typography: {
    title: {
      fontSize: 28,
      fontWeight: '700',
      lineHeight: 36,
      letterSpacing: 0.5,
      fontFamily: 'ZCOOLKuaiLe',
    },
    headline: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 26,
      letterSpacing: 0.3,
    },
    subtitle: {
      fontSize: 17,
      fontWeight: '600',
      lineHeight: 23,
      letterSpacing: 0.2,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 23,
    },
    caption: {
      fontSize: 13,
      fontWeight: '400',
      lineHeight: 19,
    },
    label: {
      fontSize: 11,
      fontWeight: '600',
      lineHeight: 14,
      letterSpacing: 0.5,
    },
    price: {
      fontSize: 22,
      fontWeight: '700',
      lineHeight: 28,
      letterSpacing: -0.3,
    },
    statNumber: {
      fontSize: 30,
      fontWeight: '700',
      lineHeight: 37,
      letterSpacing: -0.3,
    },
  },
  shadows: {
    card: {
      shadowColor: '#8B7250',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
    elevated: {
      shadowColor: '#8B7250',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 5,
    },
  },
  radii: {
    sm: 10,
    md: 14,
    lg: 18,
    xl: 22,
    full: 9999,
  },
  iconStyle: 'filled',
};
