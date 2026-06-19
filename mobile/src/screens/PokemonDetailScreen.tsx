import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { usePokemonDetail } from '@/hooks/usePokemonDetail';
import { PokemonStat } from '@/types/pokemon';
import { useFavorites } from '@/hooks/useFavorites';
import { capitalize, formatPokedexNumber, humanize, toKilograms, toMeters } from '@/utils/format';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { TypeChip } from '@/components/ui/TypeChip';
import { PokemonImage } from '@/components/pokemon/PokemonImage';
import { StatBar } from '@/components/pokemon/StatBar';
import { ErrorState } from '@/components/feedback/ErrorState';

/**
 * Tela de detalhes do Pokémon (PokeAPI): imagem, tipos, medidas,
 * habilidades, stats animados e ação de capturar.
 */
export const PokemonDetailScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePokemonDetail(id);
  const { isFavorite, toggleFavorite } = useFavorites();

  const numericId = Number(id);
  const primaryType = data?.types[0] ?? 'normal';

  return (
    <Screen padded={false}>
      <View className="px-6">
        <ScreenHeader
          onBack={() => router.back()}
          rightIcon="heart"
          rightActive={isFavorite(numericId)}
          onRightPress={() => toggleFavorite(numericId)}
        />
      </View>

      {isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <DetailSkeleton />
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
          >
            <View className="flex-row items-end justify-between">
              <View>
                <AppText weight="bold" className="text-3xl text-ink">
                  {capitalize(data.name)}
                </AppText>
                <AppText weight="medium" className="text-base text-outline">
                  {formatPokedexNumber(data.id)}
                </AppText>
              </View>
            </View>

            <Animated.View entering={FadeInDown.duration(500)} className="mt-4">
              <PokemonImage uri={data.image} type={primaryType} fill radius={24} />
            </Animated.View>

            <View className="mt-5 flex-row flex-wrap gap-2">
              {data.types.map((type: string) => (
                <TypeChip key={type} type={type} size="md" />
              ))}
            </View>

            {/* Medidas: altura, peso, habilidade principal */}
            <View className="mt-5 flex-row gap-3">
              <MetricCard label="Altura" value={toMeters(data.height)} />
              <MetricCard label="Peso" value={toKilograms(data.weight)} />
              <MetricCard
                label="Habilidade"
                value={humanize(data.abilities[0] ?? '-')}
              />
            </View>

            {/* Habilidades completas */}
            <View className="mt-6">
              <AppText weight="semibold" className="text-sm uppercase tracking-wide text-outline">
                Habilidades
              </AppText>
              <View className="mt-2 flex-row flex-wrap gap-2">
                {data.abilities.map((ability: string) => (
                  <View key={ability} className="rounded-full bg-surface px-3 py-1.5">
                    <AppText weight="medium" className="text-sm text-ink-soft">
                      {humanize(ability)}
                    </AppText>
                  </View>
                ))}
              </View>
            </View>

            {/* Stats base */}
            <Card className="mt-6 gap-3 p-5">
              <AppText weight="bold" className="text-lg text-ink">
                Stats Base
              </AppText>
              {data.stats.map((stat: PokemonStat) => (
                <StatBar key={stat.name} name={stat.name} value={stat.value} />
              ))}
            </Card>
          </ScrollView>

          <View className="border-t border-surface-muted bg-background px-6 pb-6 pt-4">
            <Button
              label="Capturar Pokémon"
              icon="plus"
              onPress={() => router.push(`/capture/${data.id}`)}
            />
          </View>
        </>
      )}
    </Screen>
  );
};

/** Cartão pequeno de métrica (altura/peso/habilidade). */
const MetricCard = ({ label, value }: { label: string; value: string }) => (
  <Card className="flex-1 items-center px-2 py-3">
    <AppText weight="medium" className="text-xs text-outline">
      {label}
    </AppText>
    <AppText weight="bold" className="mt-1 text-center text-base text-ink" numberOfLines={1}>
      {value}
    </AppText>
  </Card>
);

/** Skeleton da tela de detalhes durante o carregamento. */
const DetailSkeleton = () => (
  <View className="px-6">
    <Skeleton width="55%" height={30} />
    <Skeleton width="25%" height={16} radius={8} className="mt-2" />
    <Skeleton width="100%" height={260} radius={24} className="mt-4" />
    <View className="mt-5 flex-row gap-2">
      <Skeleton width={90} height={28} radius={999} />
      <Skeleton width={90} height={28} radius={999} />
    </View>
    <View className="mt-5 flex-row gap-3">
      <Skeleton width="31%" height={64} radius={20} />
      <Skeleton width="31%" height={64} radius={20} />
      <Skeleton width="31%" height={64} radius={20} />
    </View>
    <Skeleton width="100%" height={220} radius={24} className="mt-6" />
  </View>
);
