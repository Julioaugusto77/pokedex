import { Pressable, View } from 'react-native';
import { getTypeStyle } from '@/constants/pokemonTypes';
import { colors } from '@/constants/theme';
import { CapturedPokemon } from '@/types/captured';
import { capitalize } from '@/utils/format';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { PokemonImage } from '@/components/pokemon/PokemonImage';

interface CapturedCardProps {
  captured: CapturedPokemon;
  onEdit: (captured: CapturedPokemon) => void;
  onDelete: (captured: CapturedPokemon) => void;
}

/**
 * Card de um Pokémon capturado: imagem, apelido, espécie, nível, tipo,
 * observações e ações de Editar/Excluir.
 */
export const CapturedCard = ({ captured, onEdit, onDelete }: CapturedCardProps) => {
  return (
    <Card className="p-4">
      <View className="flex-row gap-4">
        <PokemonImage uri={captured.image} type={captured.type} size={84} radius={16} />

        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-2">
              <AppText weight="bold" className="text-xl text-ink" numberOfLines={1}>
                {captured.nickname}
              </AppText>
              <AppText className="text-sm text-ink-soft">{capitalize(captured.name)}</AppText>
            </View>

            <View
              className="rounded-full px-3 py-1"
              style={{ backgroundColor: getTypeStyle(captured.type).bg }}
            >
              <AppText
                weight="semibold"
                className="text-xs"
                style={{ color: getTypeStyle(captured.type).text }}
              >
                Lv. {captured.level}
              </AppText>
            </View>
          </View>

          {captured.notes ? (
            <AppText className="mt-1.5 text-sm italic text-ink-soft" numberOfLines={2}>
              “{captured.notes}”
            </AppText>
          ) : null}
        </View>
      </View>

      <View className="mt-4 flex-row gap-3 border-t border-surface-muted pt-3">
        <Pressable
          onPress={() => onEdit(captured)}
          className="flex-1 flex-row items-center justify-center gap-1.5 py-1"
          accessibilityRole="button"
        >
          <Icon name="edit" size={16} color={colors.primary} />
          <AppText weight="semibold" className="text-sm" style={{ color: colors.primary }}>
            Editar
          </AppText>
        </Pressable>

        <View className="w-px bg-surface-muted" />

        <Pressable
          onPress={() => onDelete(captured)}
          className="flex-1 flex-row items-center justify-center gap-1.5 py-1"
          accessibilityRole="button"
        >
          <Icon name="trash" size={16} color={colors.danger} />
          <AppText weight="semibold" className="text-sm" style={{ color: colors.danger }}>
            Excluir
          </AppText>
        </Pressable>
      </View>
    </Card>
  );
};
