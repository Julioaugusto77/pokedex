import { Pressable } from 'react-native';
import { colors, softShadow } from '@/constants/theme';
import { Icon, IconName } from './Icon';

interface FloatingButtonProps {
  icon?: IconName;
  onPress: () => void;
  accessibilityLabel: string;
}

/**
 * Botão de ação flutuante (FAB) indigo, fixado no canto inferior direito.
 */
export const FloatingButton = ({
  icon = 'plus',
  onPress,
  accessibilityLabel,
}: FloatingButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="absolute bottom-6 right-6 h-14 w-14 items-center justify-center rounded-full bg-primary"
      style={({ pressed }) => [softShadow, pressed ? { opacity: 0.9 } : null]}
    >
      <Icon name={icon} size={26} color={colors.white} strokeWidth={2.5} />
    </Pressable>
  );
};
