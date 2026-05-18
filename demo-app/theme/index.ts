export const colors = {
  bg: '#0B0B12',
  bgElevated: '#15151F',
  surface: '#FFFFFF',
  surfaceMuted: '#F4F4F7',
  text: '#0B0B12',
  textInverse: '#FFFFFF',
  textMuted: '#8E8E99',
  accent: '#FF5E60',
  accentSoft: '#FFE7E7',
  border: '#E6E6EC',
  success: '#3DDC97',
  indigo: '#5B5BF6',
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  xl: 28,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const typography = {
  display: { fontSize: 34, fontWeight: '800' as const, letterSpacing: -0.6 },
  title: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
  heading: { fontSize: 17, fontWeight: '600' as const, letterSpacing: -0.2 },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '600' as const, letterSpacing: 0.8, textTransform: 'uppercase' as const },
};
