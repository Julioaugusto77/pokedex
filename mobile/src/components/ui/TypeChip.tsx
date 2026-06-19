import { View } from 'react-native';
import { getTypeStyle } from '@/constants/pokemonTypes';
import { AppText } from './AppText';

interface TypeChipProps {
  type: string;
  size?: 'sm' | 'md';
}

/**
 * Chip pastel para o tipo do Pokémon: fundo claro do tom + texto escuro
 * do mesmo tom, garantindo contraste e legibilidade.
 */
export const TypeChip = ({ type, size = 'sm' }: TypeChipProps) => {
  const style = getTypeStyle(type);
  const padding = size === 'sm' ? 'px-3 py-1' : 'px-4 py-1.5';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <View className={`self-start rounded-full ${padding}`} style={{ backgroundColor: style.bg }}>
      <AppText
        weight="semibold"
        className={`uppercase tracking-wide ${textSize}`}
        style={{ color: style.text }}
      >
        {style.label}
      </AppText>
    </View>
  );
};
