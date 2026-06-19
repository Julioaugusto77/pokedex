/**
 * Extrai o id numérico de uma URL de recurso da PokeAPI.
 * Ex.: ".../pokemon/25/" -> 25
 */
export const extractIdFromUrl = (url: string): number => {
  const parts = url.split('/').filter(Boolean);
  return Number(parts[parts.length - 1]);
};

/**
 * Monta a URL da artwork oficial a partir do id do Pokémon.
 * Evita depender de chamadas extras só para obter a imagem na listagem.
 */
export const officialArtwork = (id: number): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

/** Garante uma URL absoluta de imagem (fallback para artwork oficial). */
export const resolveImage = (image: string | undefined, id: number): string =>
  image && image.startsWith('http') ? image : officialArtwork(id);
