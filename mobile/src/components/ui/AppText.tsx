import { Text, TextProps } from 'react-native';

/** Famílias da fonte Inter carregadas no layout raiz. */
const FONT_FAMILY = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export type FontWeight = keyof typeof FONT_FAMILY;

interface AppTextProps extends TextProps {
  weight?: FontWeight;
  className?: string;
}

/**
 * Texto base da aplicação. Garante o uso consistente da família Inter
 * (peso aplicado via fontFamily, pois RN não aceita variable fonts aqui)
 * e permite estilização via className do NativeWind.
 */
export const AppText = ({ weight = 'regular', style, className, ...rest }: AppTextProps) => {
  return (
    <Text
      className={className}
      style={[{ fontFamily: FONT_FAMILY[weight], color: '#191c1e' }, style]}
      {...rest}
    />
  );
};
