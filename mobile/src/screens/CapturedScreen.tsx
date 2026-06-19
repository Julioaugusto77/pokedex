import { useRouter } from 'expo-router';
import { Alert, FlatList, View } from 'react-native';
import { useCapturedList, useDeleteCaptured } from '@/hooks/useCaptured';
import { CapturedPokemon } from '@/types/captured';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { CapturedCard } from '@/components/captured/CapturedCard';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';

/**
 * Tela "Pokémon Capturados": consome o backend próprio e lista o time
 * com ações de editar/excluir. Mantém estados de loading/vazio/erro.
 */
export const CapturedScreen = () => {
  const router = useRouter();
  const { data, isLoading, isError, refetch, isRefetching } = useCapturedList();
  const { mutate: remove } = useDeleteCaptured();

  const confirmDelete = (captured: CapturedPokemon) => {
    Alert.alert(
      'Excluir Pokémon',
      `Tem certeza que deseja remover "${captured.nickname}" do seu time?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () =>
            remove(captured.id, {
              onError: (error) => Alert.alert('Erro', (error as Error).message),
            }),
        },
      ],
    );
  };

  const renderHeader = () => (
    <View className="pb-5 pt-2">
      <AppText weight="bold" className="text-3xl text-ink">
        Pokémon Capturados
      </AppText>
      <AppText className="mt-1 text-base text-ink-soft">Gerencie o seu time</AppText>
    </View>
  );

  if (isError) {
    return (
      <Screen>
        <ScreenHeader title="Pokédex" />
        <ErrorState onRetry={() => refetch()} />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <View className="px-6 pt-1">
        <ScreenHeader title="Pokédex" titleColor="#4648d4" />
      </View>

      <FlatList
        data={isLoading ? [] : data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, flexGrow: 1 }}
        ListHeaderComponent={renderHeader}
        ItemSeparatorComponent={() => <View className="h-4" />}
        showsVerticalScrollIndicator={false}
        refreshing={isRefetching}
        onRefresh={refetch}
        renderItem={({ item }) => (
          <CapturedCard
            captured={item}
            onEdit={(c) => router.push(`/edit/${c.id}`)}
            onDelete={confirmDelete}
          />
        )}
        ListEmptyComponent={
          isLoading ? (
            <View className="gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="p-4">
                  <View className="flex-row gap-4">
                    <Skeleton width={84} height={84} radius={16} />
                    <View className="flex-1 gap-2">
                      <Skeleton width="60%" height={20} />
                      <Skeleton width="40%" height={14} />
                      <Skeleton width="80%" height={14} />
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          ) : (
            <EmptyState
              title="Sua equipe está vazia"
              description="Continue explorando para encontrar e capturar novos companheiros para sua jornada."
              actionLabel="Explorar Pokédex"
              onAction={() => router.push('/(tabs)')}
            />
          )
        }
      />

      <FloatingButton
        icon="plus"
        accessibilityLabel="Capturar novos Pokémon"
        onPress={() => router.push('/(tabs)')}
      />
    </Screen>
  );
};
