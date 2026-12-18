export const THEME_COOKIE = 'theme';
export const THEME_MAX_AGE = 60 * 60 * 24 * 365;
export const THEMES = ['dark', 'light'] as const;

export type Theme = (typeof THEMES)[number];
export type ThemePreference = Theme | 'system';
export const THEME_PREFERENCES: ThemePreference[] = ['dark', 'light', 'system'];
export const DEFAULT_THEME_PREFERENCE: ThemePreference = 'dark';

export const THEME_COLORS: Record<Theme, string> = {
  dark: '#0f0e0d',
  light: '#f5f0e6',
};

export const parseTheme = (value: string | undefined): Theme | undefined =>
  THEMES.find((theme) => theme === value);

export const parseThemePreference = (
  value: string | undefined,
): ThemePreference =>
  THEME_PREFERENCES.find((preference) => preference === value) ??
  DEFAULT_THEME_PREFERENCE;
