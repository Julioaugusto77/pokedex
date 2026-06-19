import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/constants/theme';
import { Icon, IconName } from '@/components/ui/Icon';

/**
 * Barra de abas inferior: branca, levemente elevada, ícones line-art
 * que ficam indigo quando ativos (conforme o design).
 *
 * Usa o inset inferior da área segura para respeitar o modo edge-to-edge
 * (padrão no Android a partir do SDK 53), evitando que a barra fique
 * atrás da navegação do sistema.
 */
export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.outline,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          height: 60 + bottomInset,
          paddingTop: 8,
          paddingBottom: bottomInset,
          elevation: 12,
          shadowColor: colors.ink,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.05,
          shadowRadius: 12,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pokédex',
          tabBarIcon: ({ color }) => <TabIcon name="grid" color={color} />,
        }}
      />
      <Tabs.Screen
        name="captured"
        options={{
          title: 'Capturados',
          tabBarIcon: ({ color }) => <TabIcon name="archive" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <TabIcon name="user" color={color} />,
        }}
      />
    </Tabs>
  );
}

const TabIcon = ({ name, color }: { name: IconName; color: string }) => (
  <Icon name={name} size={24} color={color} />
);
