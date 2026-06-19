import { Pressable, TextInput, View } from 'react-native';
import { colors, softShadow } from '@/constants/theme';
import { Icon } from './Icon';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
}

/**
 * Barra de busca branca com ícone de lupa à esquerda e filtro à direita,
 * cantos de 16px e sombra suave (espelha o componente do design).
 */
export const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Buscar por nome ou número',
  onFilterPress,
}: SearchBarProps) => {
  return (
    <View
      className="flex-row items-center gap-3 rounded-control bg-surface px-4 py-3.5"
      style={softShadow}
    >
      <Icon name="search" size={20} color={colors.outline} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.outline}
        className="flex-1 text-base text-ink"
        style={{ fontFamily: 'Inter_400Regular', paddingVertical: 0 }}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      {onFilterPress ? (
        <Pressable hitSlop={8} onPress={onFilterPress}>
          <Icon name="sliders" size={20} color={colors.primary} />
        </Pressable>
      ) : null}
    </View>
  );
};
