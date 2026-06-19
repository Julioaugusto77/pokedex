import { useMemo } from 'react';
import { PokemonListItem } from '@/types/pokemon';
import { formatPokedexNumber } from '@/utils/format';

/**
 * Filtra a lista de pokémon por nome ou número (cliente).
 * Separa a regra de busca da tela Home.
 */
export const usePokemonSearch = (
  pokemon: PokemonListItem[],
  term: string,
): PokemonListItem[] => {
  return useMemo(() => {
    const query = term.trim().toLowerCase();
    if (!query) return pokemon;

    return pokemon.filter((p) => {
      const byName = p.name.toLowerCase().includes(query);
      const byNumber =
        String(p.id).includes(query) ||
        formatPokedexNumber(p.id).toLowerCase().includes(query);
      return byName || byNumber;
    });
  }, [pokemon, term]);
};
