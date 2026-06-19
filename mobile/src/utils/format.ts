/**
 * Funções utilitárias de formatação reutilizáveis.
 */

/** Formata o número da Pokédex: 1 -> "#001". */
export const formatPokedexNumber = (id: number): string => `#${String(id).padStart(3, '0')}`;

/** Capitaliza a primeira letra (nomes da PokeAPI vêm em minúsculo). */
export const capitalize = (value: string): string =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

/** Decímetros -> metros (altura da PokeAPI). */
export const toMeters = (decimeters: number): string => `${(decimeters / 10).toFixed(1)} m`;

/** Hectogramas -> quilogramas (peso da PokeAPI). */
export const toKilograms = (hectograms: number): string => `${(hectograms / 10).toFixed(1)} kg`;

/** Substitui hífens por espaço e capitaliza (ex.: "special-attack"). */
export const humanize = (value: string): string =>
  value
    .split('-')
    .map(capitalize)
    .join(' ');
