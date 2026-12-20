export const THEME_TOKENS = {
  dark: {
    canvas: '#0f0e0d',
    surface: '#171513',
    'surface-raised': '#211e1a',
    fg: '#ece6da',
    'fg-muted': '#a9a193',
    'border-strong': '#766d5e',
    accent: '#e5573f',
    'on-accent': '#0f0e0d',
    support: '#8fc0ac',
    highlight: '#cfa95f',
    focus: '#cfa95f',
    'illustration-ink': '#ece6da',
    'illustration-accent': '#cfa95f',
  },
  light: {
    canvas: '#f5f0e6',
    surface: '#ece5d6',
    'surface-raised': '#e3dac6',
    fg: '#1c1a17',
    'fg-muted': '#5a544a',
    'border-strong': '#7d725d',
    accent: '#a62f1c',
    'on-accent': '#ffffff',
    support: '#2f6a56',
    highlight: '#7a5810',
    focus: '#7a5810',
    'illustration-ink': '#1c1a17',
    'illustration-accent': '#7a5810',
  },
};

export const CONTRAST_PAIRS = [
  ['fg', 'canvas', 4.5],
  ['fg', 'surface', 4.5],
  ['fg', 'surface-raised', 4.5],
  ['fg-muted', 'canvas', 4.5],
  ['fg-muted', 'surface', 4.5],
  ['fg-muted', 'surface-raised', 4.5],
  ['accent', 'canvas', 4.5],
  ['accent', 'surface', 4.5],
  ['accent', 'surface-raised', 4.5],
  ['support', 'canvas', 4.5],
  ['support', 'surface', 4.5],
  ['support', 'surface-raised', 4.5],
  ['highlight', 'canvas', 4.5],
  ['highlight', 'surface', 4.5],
  ['highlight', 'surface-raised', 4.5],
  ['on-accent', 'accent', 4.5],
  ['canvas', 'highlight', 4.5],
  ['focus', 'canvas', 3],
  ['focus', 'surface', 3],
  ['focus', 'surface-raised', 3],
  ['border-strong', 'canvas', 3],
  ['border-strong', 'surface', 3],
  ['border-strong', 'surface-raised', 3],
  ['illustration-ink', 'canvas', 3],
  ['illustration-accent', 'canvas', 3],
  ['illustration-ink', 'surface', 3],
  ['illustration-accent', 'surface', 3],
];

export function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((index) => {
    const channel = parseInt(hex.slice(index, index + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}
