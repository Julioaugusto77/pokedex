import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { colors } from '@/constants/theme';
import { usePokemonList } from '@/hooks/usePokemonList';
import { usePokemonSearch } from '@/hooks/usePokemonSearch';
import { PokemonListItem } from '@/types/pokemon';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { SearchBar } from '@/components/ui/SearchBar';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { PokemonCard } from '@/components/pokemon/PokemonCard';
import { PokemonCardSkeleton } from '@/components/pokemon/PokemonCardSkeleton';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';

/**
 * Tela Home (Pokédex): grade de pokémon com busca por nome/número,
 * scroll infinito e estados de carregamento, vazio e erro.
 * A lógica de dados e busca fica nos hooks; a tela apenas compõe a UI.
 */
export const HomeScreen = () => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const {
    pokemon,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePokemonList();

  const filtered = usePokemonSearch(pokemon, search);

  const goToDetail = (item: PokemonListItem) => router.push(`/pokemon/${item.id}`);

  const renderHeader = () => (
    <View className="pb-4 pt-2">
      <AppText weight="bold" className="text-3xl text-ink">
        Pokédex
      </AppText>
      <AppText className="mt-1 text-base text-ink-soft">
        Explore e capture seus Pokémon favoritos
      </AppText>
      <View className="mt-5">
        <SearchBar value={search} onChangeText={setSearch} onFilterPress={() => setSearch('')} />
      </View>
    </View>
  );

  if (isError) {
    return (
      <Screen>
        {renderHeader()}
        <ErrorState onRetry={() => refetch()} />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <FlatList
        data={isLoading ? [] : filtered}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
        columnWrapperStyle={{ gap: 16 }}
        ItemSeparatorComponent={() => <View className="h-4" />}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View className="flex-1">
            <PokemonCard pokemon={item} onPress={goToDetail} />
          </View>
        )}
        ListEmptyComponent={
          isLoading ? (
            <SkeletonGrid />
          ) : (
            <EmptyState
              title="Nenhum Pokémon encontrado"
              description="Tente buscar por outro nome ou número."
            />
          )
        }
        onEndReachedThreshold={0.4}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage && !search) fetchNextPage();
        }}
        ListFooterComponent={
          isFetchingNextPage ? (
            <View className="py-6">
              <ActivityIndicator color={colors.primary} />
            </View>
          ) : null
        }
      />

      <FloatingButton
        icon="archive"
        accessibilityLabel="Ver capturados"
        onPress={() => router.push('/(tabs)/captured')}
      />
    </Screen>
  );
};

/** Grade de skeletons exibida durante o carregamento inicial. */
const SkeletonGrid = () => (
  <View className="flex-row flex-wrap gap-4">
    {Array.from({ length: 6 }).map((_, index) => (
      <View key={index} style={{ width: '47%' }}>
        <PokemonCardSkeleton />
      </View>
    ))}
  </View>
);
