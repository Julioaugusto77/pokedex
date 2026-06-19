import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { STAT_LABELS } from '@/constants/pokemonTypes';
import { colors } from '@/constants/theme';
import { AppText } from '@/components/ui/AppText';

interface StatBarProps {
  name: string;
  value: number;
  /** valor máximo usado para a proporção da barra */
  max?: number;
}

/**
 * Linha de stat com rótulo, valor e barra de progresso animada.
 * A barra cresce suavemente ao montar (efeito de carregamento do design).
 */
export const StatBar = ({ name, value, max = 160 }: StatBarProps) => {
  const progress = useSharedValue(0);
  const ratio = Math.min(value / max, 1);

  useEffect(() => {
    progress.value = withTiming(ratio, { duration: 700 });
  }, [progress, ratio]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <View className="flex-row items-center">
      <AppText weight="medium" className="w-20 text-sm text-ink-soft">
        {STAT_LABELS[name] ?? name}
      </AppText>
      <AppText weight="bold" className="w-10 text-sm text-ink">
        {value}
      </AppText>
      <View className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-container">
        <Animated.View
          style={[{ height: '100%', borderRadius: 999, backgroundColor: colors.primary }, animatedStyle]}
        />
      </View>
    </View>
  );
};
