/**
 * Mapa de cores pastel por tipo de Pokémon e tradução PT-BR.
 * Mantém o visual "chip pastel + texto escuro do mesmo tom" do design.
 */
export interface TypeStyle {
  bg: string;
  text: string;
  label: string;
}

const fallback: TypeStyle = { bg: '#edeef0', text: '#464554', label: 'Desconhecido' };

export const TYPE_STYLES: Record<string, TypeStyle> = {
  normal: { bg: '#ECECE4', text: '#6D6D5E', label: 'Normal' },
  fire: { bg: '#FDE1E0', text: '#C24A3F', label: 'Fogo' },
  water: { bg: '#E0F1FD', text: '#2F6FA8', label: 'Água' },
  grass: { bg: '#DEF3EF', text: '#2C8466', label: 'Planta' },
  electric: { bg: '#FFF4D1', text: '#A8862B', label: 'Elétrico' },
  ice: { bg: '#E2F6F6', text: '#3A8C8C', label: 'Gelo' },
  fighting: { bg: '#FBE2D9', text: '#B5532E', label: 'Lutador' },
  poison: { bg: '#F0E4FA', text: '#7B4BA8', label: 'Venenoso' },
  ground: { bg: '#F3E9D5', text: '#9A7A3A', label: 'Terrestre' },
  flying: { bg: '#E9ECFB', text: '#5A63B5', label: 'Voador' },
  psychic: { bg: '#FFE4EE', text: '#C24A7E', label: 'Psíquico' },
  bug: { bg: '#EAF1D9', text: '#74883A', label: 'Inseto' },
  rock: { bg: '#EDE7DA', text: '#8A7A4F', label: 'Pedra' },
  ghost: { bg: '#E7E2F2', text: '#665594', label: 'Fantasma' },
  dragon: { bg: '#E2E2FB', text: '#5547B5', label: 'Dragão' },
  dark: { bg: '#E2DFDC', text: '#5A534D', label: 'Sombrio' },
  steel: { bg: '#E8ECF1', text: '#5E6B7A', label: 'Metálico' },
  fairy: { bg: '#FCE4F1', text: '#B5538A', label: 'Fada' },
};

export const getTypeStyle = (type: string): TypeStyle =>
  TYPE_STYLES[type?.toLowerCase()] ?? fallback;

/**
 * Tradução PT-BR dos nomes de stats da PokeAPI.
 */
export const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Velocidade',
};
