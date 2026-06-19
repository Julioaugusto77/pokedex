import { ReactNode } from 'react';
import { View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';

interface FormFieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

/**
 * Invólucro de campo de formulário: rótulo, conteúdo e mensagem de erro.
 * Padroniza o espaçamento e a exibição de validação em todos os forms.
 */
export const FormField = ({ label, error, children }: FormFieldProps) => {
  return (
    <View className="gap-2">
      <AppText weight="semibold" className="text-sm text-ink-soft">
        {label}
      </AppText>
      {children}
      {error ? (
        <View className="flex-row items-center gap-1">
          <Icon name="zap" size={13} color={colors.danger} />
          <AppText className="text-xs" style={{ color: colors.danger }}>
            {error}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};
