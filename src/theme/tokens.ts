export const COLORS = {
  background: '#FAF6F0',
  surface: '#FFFFFF',
  surfaceMuted: '#F3ECE2',
  primary: '#B84A27',
  primaryPressed: '#973A1D',
  accent: '#D4942A',
  accentSoft: '#FDF3E1',
  text: '#1F1B18',
  textSecondary: '#5C534A',
  border: '#E5DDD3',
  success: '#256D43',
  successSoft: '#E9F5EE',
  danger: '#B3261E',
  dangerSoft: '#FCECEB',
  white: '#FFFFFF',
} as const;

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const RADII = {
  sm: 10,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export const TYPOGRAPHY = {
  screenTitle: 28,
  sectionTitle: 22,
  cardTitle: 20,
  body: 17,
  bodyLarge: 18,
  caption: 15,
  button: 18,
} as const;

export const TOUCH_TARGETS = {
  minButtonHeight: 56,
  stepperSize: 48,
} as const;
