import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { AppText } from '@/components/ui/AppText';
import { Pokeball } from '@/components/ui/Pokeball';
import { colors } from '@/constants/theme';

/**
 * Tela inicial (Splash). Exibe o logo com uma leve animação de respiro
 * e, após um curto intervalo, navega para as abas principais.
 */
export const SplashScreen = () => {
  const router = useRouter();
  const scale = useSharedValue(0.9);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 900 }),
        withTiming(0.92, { duration: 900 }),
      ),
      -1,
      true,
    );

    const timeout = setTimeout(() => router.replace('/(tabs)'), 2200);
    return () => clearTimeout(timeout);
  }, [router, scale]);

  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Animated.View style={logoStyle}>
        <Pokeball size={140} />
      </Animated.View>

      <Animated.View entering={FadeIn.delay(300).duration(600)} className="mt-10 items-center">
        <AppText weight="bold" className="text-3xl" style={{ color: colors.primary }}>
          Pokédex
        </AppText>
        <AppText className="mt-2 text-base text-ink-soft">
          Gotta catch &apos;em all... but make it minimalist.
        </AppText>
      </Animated.View>

      <View className="absolute bottom-16 items-center">
        <AppText weight="medium" className="text-xs uppercase tracking-widest text-outline">
          Inicializando dados...
        </AppText>
      </View>
    </View>
  );
};
