import { TextInput, TextInputProps, View } from 'react-native';
import { colors } from '@/constants/theme';

interface TextFieldProps extends TextInputProps {
  hasError?: boolean;
  multiline?: boolean;
}

/**
 * Campo de texto base com o visual do design: fundo branco, cantos de
 * 16px e borda sutil que fica vermelha quando há erro.
 */
export const TextField = ({ hasError, multiline, style, ...rest }: TextFieldProps) => {
  return (
    <View
      className="rounded-control bg-surface px-4"
      style={{
        borderWidth: 1,
        borderColor: hasError ? colors.danger : colors.outlineVariant,
        paddingVertical: multiline ? 12 : 14,
      }}
    >
      <TextInput
        placeholderTextColor={colors.outline}
        multiline={multiline}
        className="text-base text-ink"
        style={[
          {
            fontFamily: 'Inter_400Regular',
            paddingVertical: 0,
            minHeight: multiline ? 80 : undefined,
            textAlignVertical: multiline ? 'top' : 'center',
          },
          style,
        ]}
        {...rest}
      />
    </View>
  );
};
