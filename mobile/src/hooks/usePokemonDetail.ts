import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/constants/queryKeys';
import { pokemonService } from '@/services/pokemonService';

/**
 * Detalhe de um pokémon específico (PokeAPI).
 */
export const usePokemonDetail = (id?: string | number) =>
  useQuery({
    queryKey: queryKeys.pokemonDetail(id ?? ''),
    queryFn: () => pokemonService.getById(id as string | number),
    enabled: id !== undefined && id !== '',
    staleTime: 1000 * 60 * 10,
  });
