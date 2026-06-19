import { Pressable, View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

interface ScreenHeaderProps {
  title?: string;
  onBack?: () => void;
  /** Cor do título (alguns headers do design usam indigo). */
  titleColor?: string;
  centerTitle?: boolean;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightActive?: boolean;
}

/**
 * Cabeçalho de tela reutilizável: botão voltar opcional, título e uma
 * ação à direita opcional (ex.: favoritar, configurações).
 */
export const ScreenHeader = ({
  title,
  onBack,
  titleColor = colors.ink,
  centerTitle = false,
  rightIcon,
  onRightPress,
  rightActive = false,
}: ScreenHeaderProps) => {
  return (
    <View className="h-12 flex-row items-center">
      <View className="w-10">
        {onBack ? (
          <Pressable
            hitSlop={8}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <Icon name="arrow-left" size={24} color={colors.primary} />
          </Pressable>
        ) : null}
      </View>

      {title ? (
        <AppText
          weight="bold"
          className={`flex-1 text-xl ${centerTitle ? 'text-center' : ''}`}
          style={{ color: titleColor }}
        >
          {title}
        </AppText>
      ) : (
        <View className="flex-1" />
      )}

      <View className="w-10 items-end">
        {rightIcon ? (
          <Pressable hitSlop={8} onPress={onRightPress} accessibilityRole="button">
            <Icon
              name={rightIcon}
              size={24}
              color={rightActive ? colors.danger : colors.ink}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};
