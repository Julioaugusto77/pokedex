import { ReactNode } from 'react';
import { View } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps {
  children: ReactNode;
  /** Aplica o padding horizontal padrão de 24px (margin-mobile do design). */
  padded?: boolean;
  edges?: Edge[];
  className?: string;
}

/**
 * Contêiner base de tela: fundo padrão + área segura.
 * Mantém a margem lateral consistente em todas as telas.
 */
export const Screen = ({
  children,
  padded = true,
  edges = ['top'],
  className = '',
}: ScreenProps) => {
  return (
    <SafeAreaView edges={edges} className="flex-1 bg-background">
      <View className={`flex-1 ${padded ? 'px-6' : ''} ${className}`}>{children}</View>
    </SafeAreaView>
  );
};
