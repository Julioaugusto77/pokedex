import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { queryKeys } from '@/constants/queryKeys';
import { pokemonService } from '@/services/pokemonService';
import { config } from '@/constants/config';
import { PokemonListItem } from '@/types/pokemon';

/**
 * Lista paginada (scroll infinito) de pokémon da PokeAPI.
 * Mantém a lógica de paginação fora das telas.
 */
export const usePokemonList = () => {
  const query = useInfiniteQuery({
    queryKey: queryKeys.pokemonList,
    queryFn: ({ pageParam }) => pokemonService.list(pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < config.pageSize ? undefined : allPages.length,
    staleTime: 1000 * 60 * 5,
  });

  const pokemon: PokemonListItem[] = useMemo(
    () => query.data?.pages.flat() ?? [],
    [query.data],
  );

  return { ...query, pokemon };
};
