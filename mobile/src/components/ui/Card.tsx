import { ReactNode } from 'react';
import { View, ViewProps } from 'react-native';
import { softShadow } from '@/constants/theme';

interface CardProps extends ViewProps {
  children: ReactNode;
  className?: string;
  /** Aplica a sombra suave (glow) do design. Padrão: true. */
  elevated?: boolean;
}

/**
 * Cartão branco com cantos arredondados (24px) e sombra difusa.
 * Unidade visual base reutilizada por toda a aplicação.
 */
export const Card = ({ children, className = '', elevated = true, style, ...rest }: CardProps) => {
  return (
    <View
      className={`rounded-card bg-surface ${className}`}
      style={[elevated ? softShadow : undefined, style]}
      {...rest}
    >
      {children}
    </View>
  );
};
