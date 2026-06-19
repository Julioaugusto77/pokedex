import { pokeApiClient } from '@/api/pokeApiClient';
import { config } from '@/constants/config';
import { PokemonDetail, PokemonListItem } from '@/types/pokemon';
import { extractIdFromUrl, resolveImage } from '@/utils/pokemon';

/** Resposta crua do endpoint de listagem da PokeAPI. */
interface RawListResponse {
  results: { name: string; url: string }[];
}

/** Subconjunto da resposta crua de detalhe que realmente consumimos. */
interface RawPokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    other?: { ['official-artwork']?: { front_default: string | null } };
    front_default: string | null;
  };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
}

/** Normaliza o detalhe cru da PokeAPI para o tipo de domínio. */
const normalizeDetail = (raw: RawPokemon): PokemonDetail => ({
  id: raw.id,
  name: raw.name,
  image: resolveImage(raw.sprites.other?.['official-artwork']?.front_default ?? undefined, raw.id),
  height: raw.height,
  weight: raw.weight,
  types: raw.types.map((t) => t.type.name),
  abilities: raw.abilities.map((a) => a.ability.name),
  stats: raw.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
});

/**
 * Serviço de leitura da PokeAPI.
 * Concentra as chamadas HTTP e a normalização de dados.
 */
export const pokemonService = {
  /**
   * Lista paginada de pokémon já com imagem e tipo principal.
   * Faz N requisições de detalhe em paralelo para obter os tipos.
   */
  async list(page = 0): Promise<PokemonListItem[]> {
    const offset = page * config.pageSize;
    const { data } = await pokeApiClient.get<RawListResponse>('/pokemon', {
      params: { limit: config.pageSize, offset },
    });

    const details = await Promise.all(
      data.results.map(async ({ url }) => {
        const id = extractIdFromUrl(url);
        const { data: raw } = await pokeApiClient.get<RawPokemon>(`/pokemon/${id}`);
        const item: PokemonListItem = {
          id: raw.id,
          name: raw.name,
          image: resolveImage(
            raw.sprites.other?.['official-artwork']?.front_default ?? undefined,
            raw.id,
          ),
          primaryType: raw.types[0]?.type.name ?? 'normal',
          types: raw.types.map((t) => t.type.name),
        };
        return item;
      }),
    );

    return details;
  },

  /** Detalhe completo (normalizado) de um pokémon. */
  async getById(id: string | number): Promise<PokemonDetail> {
    const { data } = await pokeApiClient.get<RawPokemon>(`/pokemon/${id}`);
    return normalizeDetail(data);
  },
};
