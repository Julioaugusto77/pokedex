import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { usePokemonDetail } from '@/hooks/usePokemonDetail';
import { useCreateCaptured } from '@/hooks/useCaptured';
import { CapturedFormValues } from '@/utils/validation';
import { capitalize, formatPokedexNumber } from '@/utils/format';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { TypeChip } from '@/components/ui/TypeChip';
import { PokemonImage } from '@/components/pokemon/PokemonImage';
import { CapturedForm } from '@/components/captured/CapturedForm';
import { ErrorState } from '@/components/feedback/ErrorState';

/**
 * Tela de captura: mostra o Pokémon escolhido e um formulário para
 * salvar apelido, nível e observações no backend próprio.
 */
export const CaptureScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePokemonDetail(id);
  const { mutate, isPending } = useCreateCaptured();

  const handleSubmit = (values: CapturedFormValues) => {
    if (!data) return;

    mutate(
      {
        pokemonId: data.id,
        name: data.name,
        image: data.image,
        type: data.types[0] ?? 'normal',
        nickname: values.nickname,
        level: values.level,
        notes: values.notes ?? null,
      },
      {
        onSuccess: () => router.replace('/(tabs)/captured'),
        onError: (error) =>
          Alert.alert('Erro ao capturar', (error as Error).message),
      },
    );
  };

  return (
    <Screen padded={false}>
      <View className="px-6">
        <ScreenHeader title="Capturar Pokémon" centerTitle onBack={() => router.back()} />
      </View>

      {isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
        >
          {isLoading || !data ? (
            <Skeleton width="100%" height={280} radius={24} />
          ) : (
            <Card className="items-center p-6">
              <View className="w-44">
                <PokemonImage uri={data.image} type={data.types[0] ?? 'normal'} fill radius={20} />
              </View>
              <AppText weight="bold" className="mt-4 text-2xl text-ink">
                {capitalize(data.name)}
              </AppText>
              <AppText weight="medium" className="text-base text-outline">
                {formatPokedexNumber(data.id)}
              </AppText>
              <View className="mt-3">
                <TypeChip type={data.types[0] ?? 'normal'} size="md" />
              </View>
            </Card>
          )}

          <View className="mt-7">
            <CapturedForm
              submitLabel="Salvar no meu time"
              submitting={isPending}
              onSubmit={handleSubmit}
              footer={
                <Pressable onPress={() => router.back()} className="items-center py-2">
                  <AppText weight="semibold" className="text-base text-ink-soft">
                    Cancelar
                  </AppText>
                </Pressable>
              }
            />
          </View>
        </ScrollView>
      )}
    </Screen>
  );
};
