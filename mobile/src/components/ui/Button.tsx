import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  View,
} from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

type Variant = 'primary' | 'outline' | 'ghost' | 'danger-outline';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: Variant;
  loading?: boolean;
  icon?: IconName;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-primary',
  outline: 'bg-surface border border-outline-variant',
  ghost: 'bg-transparent',
  'danger-outline': 'bg-surface border border-danger',
};

const LABEL_COLOR: Record<Variant, string> = {
  primary: colors.white,
  outline: colors.ink,
  ghost: colors.inkSoft,
  'danger-outline': colors.danger,
};

/**
 * Botão reutilizável com variações de estilo, ícone opcional e estado
 * de carregamento. Cantos de 16px e padding generoso, conforme o design.
 */
export const Button = ({
  label,
  variant = 'primary',
  loading = false,
  icon,
  fullWidth = true,
  disabled,
  ...rest
}: ButtonProps) => {
  const isDisabled = disabled || loading;
  const labelColor = LABEL_COLOR[variant];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={`flex-row items-center justify-center gap-2 rounded-control px-5 py-4 ${
        VARIANT_CLASSES[variant]
      } ${fullWidth ? 'w-full' : ''} ${isDisabled ? 'opacity-60' : ''}`}
      style={({ pressed }) => (pressed && !isDisabled ? { opacity: 0.85 } : undefined)}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon ? <Icon name={icon} size={18} color={labelColor} /> : null}
          <AppText weight="semibold" style={{ color: labelColor }} className="text-base">
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
};
