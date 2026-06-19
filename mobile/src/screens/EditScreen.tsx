import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, View } from 'react-native';
import {
  useCapturedDetail,
  useDeleteCaptured,
  useUpdateCaptured,
} from '@/hooks/useCaptured';
import { CapturedFormValues } from '@/utils/validation';
import { capitalize, formatPokedexNumber } from '@/utils/format';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { TypeChip } from '@/components/ui/TypeChip';
import { PokemonImage } from '@/components/pokemon/PokemonImage';
import { CapturedForm } from '@/components/captured/CapturedForm';
import { ErrorState } from '@/components/feedback/ErrorState';

/**
 * Tela de edição de um Pokémon capturado.
 * Reaproveita o CapturedForm e adiciona a ação de excluir.
 */
export const EditScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useCapturedDetail(id);
  const { mutate: update, isPending } = useUpdateCaptured(id ?? '');
  const { mutate: remove, isPending: isDeleting } = useDeleteCaptured();

  const handleUpdate = (values: CapturedFormValues) => {
    update(
      { nickname: values.nickname, level: values.level, notes: values.notes ?? null },
      {
        onSuccess: () => router.back(),
        onError: (error) => Alert.alert('Erro ao salvar', (error as Error).message),
      },
    );
  };

  const handleDelete = () => {
    if (!id) return;
    Alert.alert('Excluir Pokémon', 'Esta ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () =>
          remove(id, {
            onSuccess: () => router.replace('/(tabs)/captured'),
            onError: (error) => Alert.alert('Erro', (error as Error).message),
          }),
      },
    ]);
  };

  return (
    <Screen padded={false}>
      <View className="px-6">
        <ScreenHeader title="Editar Pokémon" centerTitle onBack={() => router.back()} />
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
            <Skeleton width="100%" height={260} radius={24} />
          ) : (
            <Card className="items-center p-6">
              <View className="w-40">
                <PokemonImage uri={data.image} type={data.type} fill radius={20} />
              </View>
              <AppText weight="medium" className="mt-4 text-base text-outline">
                {formatPokedexNumber(data.pokemonId)}
              </AppText>
              <AppText weight="bold" className="text-2xl text-ink">
                {capitalize(data.name)}
              </AppText>
              <View className="mt-3">
                <TypeChip type={data.type} size="md" />
              </View>
            </Card>
          )}

          {data ? (
            <View className="mt-7">
              <CapturedForm
                submitLabel="Salvar alterações"
                submitting={isPending}
                onSubmit={handleUpdate}
                defaultValues={{
                  nickname: data.nickname,
                  level: data.level,
                  notes: data.notes ?? '',
                }}
                footer={
                  <Button
                    label="Excluir Pokémon"
                    icon="trash"
                    variant="danger-outline"
                    loading={isDeleting}
                    onPress={handleDelete}
                  />
                }
              />
            </View>
          ) : null}
        </ScrollView>
      )}
    </Screen>
  );
};
