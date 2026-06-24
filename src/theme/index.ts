import { Theme, ThemeName } from './types';
import { warmTheme } from './warm';
import { whiteTheme } from './white';
import { darkTheme } from './dark';
import { pinkTheme } from './pink';

export const themes: Record<ThemeName, Theme> = {
  warm: warmTheme,
  white: whiteTheme,
  dark: darkTheme,
  pink: pinkTheme,
};

export { Theme, ThemeName };
export type { ThemeColors, ThemeSpacing, ThemeTypography, ThemeShadows, ThemeRadii } from './types';
