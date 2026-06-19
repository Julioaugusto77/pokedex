/**
 * Tokens de tema centralizados (cores, raios, espaçamento e sombras).
 * Derivados da direção de design "Pocket Scholar" (pasta /dd).
 * Usados em StyleSheet/props que não aceitam classes do NativeWind.
 */
export const colors = {
  background: '#f8f9fb',
  surface: '#ffffff',
  surfaceMuted: '#f3f4f6',
  surfaceContainer: '#edeef0',
  primary: '#4648d4',
  primarySoft: '#e1e0ff',
  primaryContainer: '#6063ee',
  secondary: '#1b6b4f',
  secondaryContainer: '#a6f2cf',
  ink: '#191c1e',
  inkSoft: '#464554',
  outline: '#767586',
  outlineVariant: '#c7c4d7',
  danger: '#ba1a1a',
  dangerSoft: '#ffdad6',
  white: '#ffffff',
} as const;

export const radius = {
  control: 16,
  card: 24,
  full: 9999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

/**
 * Sombra suave e difusa (glow), conforme o perfil de elevação do design.
 */
export const softShadow = {
  shadowColor: '#191c1e',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.06,
  shadowRadius: 20,
  elevation: 3,
} as const;
