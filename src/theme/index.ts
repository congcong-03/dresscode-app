import { Theme, ThemeName } from './types';
import { whiteTheme } from './white';
import { darkTheme } from './dark';
import { pinkTheme } from './pink';

export const themes: Record<ThemeName, Theme> = {
  white: whiteTheme,
  dark: darkTheme,
  pink: pinkTheme,
};

export { Theme, ThemeName };
export type { ThemeColors, ThemeSpacing, ThemeTypography, ThemeShadows, ThemeRadii } from './types';
