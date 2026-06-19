/**
 * Tipos do domínio "Pokémon" já normalizados para uso na UI.
 * Apenas o necessário é mantido — não espelhamos toda a PokeAPI.
 */
export interface PokemonListItem {
  id: number;
  name: string;
  image: string;
  /** tipo principal, usado para o chip do card */
  primaryType: string;
  types: string[];
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  image: string;
  types: string[];
  /** altura em metros */
  height: number;
  /** peso em quilogramas */
  weight: number;
  abilities: string[];
  stats: PokemonStat[];
}
