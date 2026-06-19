import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '@/constants/theme';

interface PokeballProps {
  size?: number;
}

/**
 * Logo Pokébola em SVG — metade superior indigo, inferior branca,
 * faixa central e botão, conforme a splash do design.
 */
export const Pokeball = ({ size = 120 }: PokeballProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* Base branca */}
      <Circle cx={50} cy={50} r={46} fill={colors.white} stroke={colors.ink} strokeWidth={4} />
      {/* Metade superior */}
      <Path
        d="M5 50a45 45 0 0 1 90 0z"
        fill={colors.primary}
        stroke={colors.ink}
        strokeWidth={4}
      />
      {/* Faixa central */}
      <Path d="M5 50h28a17 17 0 0 1 34 0h28" fill="none" stroke={colors.ink} strokeWidth={4} />
      {/* Botão central */}
      <Circle cx={50} cy={50} r={13} fill={colors.white} stroke={colors.ink} strokeWidth={4} />
      <Circle cx={50} cy={50} r={5} fill={colors.surfaceContainer} />
    </Svg>
  );
};
