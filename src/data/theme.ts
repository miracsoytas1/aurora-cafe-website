export const theme = {
  colors: {
    canvas: '247 241 233',
    canvasSoft: '240 231 220',
    surface: '255 251 246',
    surfaceMuted: '249 243 235',
    line: '221 207 191',
    text: '44 34 27',
    muted: '119 104 89',
    espresso: '93 61 44',
    espressoSoft: '132 92 66',
    terracotta: '184 104 77',
    terracottaSoft: '214 162 141',
    olive: '114 122 89',
    cream: '255 253 249',
  },
  fonts: {
    heading: "'Cormorant Garamond', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },
  radii: {
    xl: '1.75rem',
    lg: '1.25rem',
    md: '0.95rem',
    sm: '0.7rem',
  },
  shadows: {
    card: '0 18px 40px rgb(72 53 40 / 0.08)',
    elevated: '0 28px 80px rgb(72 53 40 / 0.12)',
  },
  motion: {
    premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
} as const;

export const cssVariables = `
:root {
  --color-canvas: ${theme.colors.canvas};
  --color-canvas-soft: ${theme.colors.canvasSoft};
  --color-surface: ${theme.colors.surface};
  --color-surface-muted: ${theme.colors.surfaceMuted};
  --color-line: ${theme.colors.line};
  --color-text: ${theme.colors.text};
  --color-muted: ${theme.colors.muted};
  --color-espresso: ${theme.colors.espresso};
  --color-espresso-soft: ${theme.colors.espressoSoft};
  --color-terracotta: ${theme.colors.terracotta};
  --color-terracotta-soft: ${theme.colors.terracottaSoft};
  --color-olive: ${theme.colors.olive};
  --color-cream: ${theme.colors.cream};
  --font-heading: ${theme.fonts.heading};
  --font-body: ${theme.fonts.body};
  --radius-xl: ${theme.radii.xl};
  --radius-lg: ${theme.radii.lg};
  --radius-md: ${theme.radii.md};
  --radius-sm: ${theme.radii.sm};
  --shadow-card: ${theme.shadows.card};
  --shadow-elevated: ${theme.shadows.elevated};
  --ease-premium: ${theme.motion.premium};
}
`;
