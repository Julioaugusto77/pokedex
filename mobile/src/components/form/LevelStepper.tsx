import { Pressable, TextInput, View } from 'react-native';
import { colors } from '@/constants/theme';
import { Icon } from '@/components/ui/Icon';

interface LevelStepperProps {
  value: number;
  onChange: (value: number) => void;
  hasError?: boolean;
  min?: number;
  max?: number;
}

/**
 * Campo numérico de nível com controles de incremento/decremento,
 * conforme o input do formulário de captura no design.
 */
export const LevelStepper = ({
  value,
  onChange,
  hasError,
  min = 1,
  max = 100,
}: LevelStepperProps) => {
  const clamp = (n: number) => Math.min(Math.max(n, min), max);

  return (
    <View
      className="flex-row items-center rounded-control bg-surface px-4"
      style={{
        borderWidth: 1,
        borderColor: hasError ? colors.danger : colors.outlineVariant,
        paddingVertical: 6,
      }}
    >
      <TextInput
        value={String(value ?? '')}
        onChangeText={(text) => {
          const parsed = Number(text.replace(/[^0-9]/g, ''));
          onChange(Number.isNaN(parsed) ? min : clamp(parsed));
        }}
        keyboardType="number-pad"
        className="flex-1 text-base text-ink"
        style={{ fontFamily: 'Inter_400Regular', paddingVertical: 8 }}
      />
      <View className="gap-1">
        <Pressable hitSlop={6} onPress={() => onChange(clamp((value ?? min) + 1))}>
          <Icon name="chevron-down" size={16} color={colors.outline} strokeWidth={2.5} />
        </Pressable>
        <Pressable hitSlop={6} onPress={() => onChange(clamp((value ?? min) - 1))}>
          <View style={{ transform: [{ rotate: '180deg' }] }}>
            <Icon name="chevron-down" size={16} color={colors.outline} strokeWidth={2.5} />
          </View>
        </Pressable>
      </View>
    </View>
  );
};
