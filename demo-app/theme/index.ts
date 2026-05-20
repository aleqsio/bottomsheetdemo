/**
 * Software Mansion brand theme.
 * Source of truth: SWM "Brand elements" figma + swmansion.com.
 */

export const palette = {
  // Primary Blue (the SWM Blue) — 95% of brand surfaces
  primaryBlue100: '#001A72',
  primaryBlue80: '#334887',
  primaryBlue60: '#6676A5',
  primaryBlue40: '#99A3C3',
  primaryBlue20: '#CCD1E1',
  primaryBlue10: '#E6E8F0',

  // Brand Yellow (the accent)
  yellow100: '#FFD61E',
  yellow80: '#FFE04B',
  yellow60: '#FFE780',
  yellow40: '#FFF1B2',
  yellow20: '#FFFAE1',

  // Sky Blue (illustration accent)
  sky100: '#38ACDD',
  sky80: '#5BB9E0',
  sky60: '#87CCE8',
  sky40: '#B5E1F1',
  sky20: '#E1F3FA',

  // Coral Red (illustration accent)
  coral100: '#FF6259',
  coral80: '#FA7F7C',
  coral60: '#FFA3A1',
  coral40: '#FFD2D7',
  coral20: '#FFEDF0',

  // Mint Green (illustration accent)
  mint100: '#57B495',
  mint80: '#82CAB2',
  mint60: '#B1DFD0',
  mint40: '#DFF2EC',
  mint20: '#EBFCF7',

  // Neutrals
  black: '#000000',
  white: '#FFFFFF',
  bgMuted: '#F4F5F9',
};

export const colors = {
  // Semantic surfaces — light-first now.
  bg: palette.white,
  bgElevated: palette.bgMuted,
  bgMuted: palette.bgMuted,
  surface: palette.white,
  surfaceMuted: palette.bgMuted,
  /** Dark surface for when we explicitly invert (rare). */
  bgInverse: palette.primaryBlue100,

  // Text
  text: palette.primaryBlue100,
  textInverse: palette.white,
  textMuted: palette.primaryBlue60,
  textOnDark: 'rgba(255,255,255,0.5)',
  textOnLight: palette.primaryBlue60,

  // Brand accents (default — screens can override)
  accent: palette.yellow100,
  accentSoft: palette.yellow40,
  success: palette.mint100,
  sky: palette.sky100,
  coral: palette.coral100,

  // Borders & dividers
  border: palette.primaryBlue20,
  borderMuted: palette.primaryBlue10,
  borderInverse: 'rgba(255,255,255,0.08)',
};

/**
 * Per-screen accent assignments. Each demo gets a saturated brand accent
 * for its eyebrow, handle, tag, and decorative blob. White on white keeps
 * the brand feel; the accent does the wayfinding.
 */
export const screenAccents = {
  native: {
    main: palette.coral100,
    soft: palette.coral20,
    onAccent: palette.white,
  },
  content: {
    main: palette.mint100,
    soft: palette.mint20,
    onAccent: palette.white,
  },
  modal: {
    main: palette.sky100,
    soft: palette.sky20,
    onAccent: palette.white,
  },
  scroll: {
    main: palette.yellow100,
    soft: palette.yellow20,
    /** Yellow at 100 is bright — pair with blue text for contrast. */
    onAccent: palette.primaryBlue100,
  },
  position: {
    main: palette.primaryBlue100,
    soft: palette.primaryBlue10,
    onAccent: palette.white,
  },
  programmatic: {
    main: palette.coral80,
    soft: palette.coral20,
    onAccent: palette.white,
  },
} as const;

export type ScreenAccent = keyof typeof screenAccents;

export const radius = {
  /** 75% of brand UI: surfaces, sections, image frames. */
  none: 0,
  /** Raised cards, modals, highlight blocks. */
  lg: 12,
  /** Pills for buttons. */
  pill: 999,
  // Legacy aliases — map to nearest brand value so existing styles don't break.
  sm: 0,
  md: 12,
  xl: 12,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

/**
 * Aeonik font weights.
 * Register the .otf files via `useAeonikFonts` in `_layout.tsx`; until then,
 * `fontFamily` falls back to the system font cleanly.
 */
export const fonts = {
  regular: 'Aeonik-Regular',
  medium: 'Aeonik-Medium',
  bold: 'Aeonik-Bold',
  mono: 'Menlo',
};

export const typography = {
  display: {
    fontFamily: fonts.medium,
    fontSize: 40,
    fontWeight: '500' as const,
    letterSpacing: -0.4,
    lineHeight: 44,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 24,
    fontWeight: '500' as const,
    lineHeight: 30,
  },
  heading: {
    fontFamily: fonts.bold,
    fontSize: 18,
    fontWeight: '700' as const,
    letterSpacing: 0.2,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  caption: {
    fontFamily: fonts.medium,
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },
};

export const shadows = {
  card: {
    shadowColor: palette.primaryBlue100,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  sheet: {
    shadowColor: palette.primaryBlue100,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: -8 },
    shadowRadius: 24,
  },
};
