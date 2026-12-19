export type ThemeName = 'dark' | 'light';
export type TokenName =
  | 'canvas'
  | 'surface'
  | 'surface-raised'
  | 'fg'
  | 'fg-muted'
  | 'border-strong'
  | 'accent'
  | 'on-accent'
  | 'support'
  | 'highlight'
  | 'focus'
  | 'illustration-ink'
  | 'illustration-accent';

export const THEME_TOKENS: Record<ThemeName, Record<TokenName, string>>;
export const CONTRAST_PAIRS: readonly (readonly [TokenName, TokenName, number])[];
export function luminance(hex: string): number;
export function contrastRatio(a: string, b: string): number;
