import { Pressable, View } from 'react-native';
import { PokemonListItem } from '@/types/pokemon';
import { formatPokedexNumber, capitalize } from '@/utils/format';
import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { TypeChip } from '@/components/ui/TypeChip';
import { PokemonImage } from './PokemonImage';

interface PokemonCardProps {
  pokemon: PokemonListItem;
  onPress: (pokemon: PokemonListItem) => void;
}

/**
 * Card de Pokémon da grade da Home: imagem pastel, número, nome e tipo.
 * Toda a unidade é tocável e leva ao detalhe.
 */
export const PokemonCard = ({ pokemon, onPress }: PokemonCardProps) => {
  return (
    <Pressable
      onPress={() => onPress(pokemon)}
      style={({ pressed }) => (pressed ? { transform: [{ scale: 0.98 }] } : undefined)}
      accessibilityRole="button"
      accessibilityLabel={`Ver detalhes de ${pokemon.name}`}
    >
      <Card className="p-3">
        <PokemonImage uri={pokemon.image} type={pokemon.primaryType} fill radius={18} />
        <AppText weight="medium" className="mt-3 text-xs text-outline">
          {formatPokedexNumber(pokemon.id)}
        </AppText>
        <AppText weight="bold" className="mt-0.5 text-lg text-ink" numberOfLines={1}>
          {capitalize(pokemon.name)}
        </AppText>
        <View className="mt-2">
          <TypeChip type={pokemon.primaryType} />
        </View>
      </Card>
    </Pressable>
  );
};
