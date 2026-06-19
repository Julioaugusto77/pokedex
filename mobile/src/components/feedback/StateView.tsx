import { ReactNode } from 'react';
import { View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Icon, IconName } from '@/components/ui/Icon';

interface StateViewProps {
  icon?: IconName;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}

/**
 * Componente genérico para estados de tela (vazio / erro).
 * Centraliza ícone, título, descrição e uma ação opcional.
 */
export const StateView = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  children,
}: StateViewProps) => {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      {children}
      {icon ? (
        <View className="mb-4 h-16 w-16 items-center justify-center rounded-card bg-surface-container">
          <Icon name={icon} size={28} color={colors.outline} />
        </View>
      ) : null}
      <AppText weight="bold" className="text-center text-xl text-ink">
        {title}
      </AppText>
      {description ? (
        <AppText className="mt-2 text-center text-base leading-6 text-ink-soft">
          {description}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <View className="mt-6 w-full max-w-xs">
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
};
