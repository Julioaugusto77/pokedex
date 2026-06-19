import { useState } from 'react';
import { Image, View } from 'react-native';
import { getTypeStyle } from '@/constants/pokemonTypes';
import { Skeleton } from '@/components/ui/Skeleton';

interface PokemonImageProps {
  uri: string;
  /** tipo usado para definir o fundo pastel do contêiner */
  type: string;
  size?: number;
  radius?: number;
  /** preenche o contêiner pai em vez de tamanho fixo */
  fill?: boolean;
}

/**
 * Imagem do Pokémon dentro de um contêiner pastel arredondado.
 * Exibe um skeleton enquanto a artwork é carregada.
 */
export const PokemonImage = ({
  uri,
  type,
  size = 96,
  radius = 16,
  fill = false,
}: PokemonImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const bg = getTypeStyle(type).bg;

  const containerStyle = fill
    ? { aspectRatio: 1, borderRadius: radius, backgroundColor: bg }
    : { width: size, height: size, borderRadius: radius, backgroundColor: bg };

  return (
    <View className={`items-center justify-center overflow-hidden ${fill ? 'w-full' : ''}`} style={containerStyle}>
      {!loaded ? (
        <View className="absolute inset-0">
          <Skeleton width="100%" height="100%" radius={radius} />
        </View>
      ) : null}
      <Image
        source={{ uri }}
        resizeMode="contain"
        onLoadEnd={() => setLoaded(true)}
        style={{ width: '78%', height: '78%' }}
      />
    </View>
  );
};
