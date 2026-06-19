import { ScrollView, View } from 'react-native';
import { config } from '@/constants/config';
import { colors } from '@/constants/theme';
import { useCapturedList } from '@/hooks/useCaptured';
import { useFavorites } from '@/hooks/useFavorites';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon, IconName } from '@/components/ui/Icon';
import { Pokeball } from '@/components/ui/Pokeball';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';

interface TechItem {
  icon: IconName;
  title: string;
  subtitle: string;
  bg: string;
  color: string;
}

const TECH_STACK: TechItem[] = [
  {
    icon: 'terminal',
    title: 'React Native + Expo',
    subtitle: 'Framework Mobile',
    bg: '#e1e0ff',
    color: '#4648d4',
  },
  {
    icon: 'database',
    title: 'PokeAPI',
    subtitle: 'Fonte de dados externa',
    bg: '#a6f2cf',
    color: '#1b6b4f',
  },
  {
    icon: 'archive',
    title: 'Backend próprio (CRUD)',
    subtitle: 'Express + Prisma + SQLite',
    bg: '#ffdad6',
    color: '#ba1a1a',
  },
];

/**
 * Tela de Perfil: identidade do projeto, estatísticas (capturados e
 * favoritos), tecnologias utilizadas e versão do app.
 */
export const ProfileScreen = () => {
  const { data: captured } = useCapturedList();
  const { count: favoritesCount } = useFavorites();
  const capturedCount = captured?.length ?? 0;

  return (
    <Screen padded={false}>
      <View className="px-6">
        <ScreenHeader title="Perfil" centerTitle titleColor={colors.primary} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
      >
        {/* Identidade do projeto */}
        <View className="items-center pt-2">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-surface" style={{ elevation: 2 }}>
            <Pokeball size={64} />
          </View>
          <AppText weight="bold" className="mt-4 text-2xl text-ink">
            Pokédex App
          </AppText>
          <AppText className="text-base text-ink-soft">Projeto Acadêmico • Mobile</AppText>
        </View>

        {/* Estatísticas */}
        <View className="mt-7 flex-row gap-4">
          <StatCard icon="archive" tint="#a6f2cf" iconColor="#1b6b4f" value={capturedCount} label="Capturados" />
          <StatCard icon="heart" tint="#ffdad6" iconColor="#ba1a1a" value={favoritesCount} label="Favoritos" />
        </View>

        {/* Tech stack */}
        <AppText weight="semibold" className="mb-3 mt-8 text-sm uppercase tracking-wide" style={{ color: colors.primary }}>
          Tecnologias
        </AppText>
        <Card className="px-4">
          {TECH_STACK.map((item, index) => (
            <View
              key={item.title}
              className={`flex-row items-center py-4 ${
                index < TECH_STACK.length - 1 ? 'border-b border-surface-muted' : ''
              }`}
            >
              <View className="h-11 w-11 items-center justify-center rounded-control" style={{ backgroundColor: item.bg }}>
                <Icon name={item.icon} size={20} color={item.color} />
              </View>
              <View className="ml-3 flex-1">
                <AppText weight="bold" className="text-base text-ink">
                  {item.title}
                </AppText>
                <AppText className="text-sm text-ink-soft">{item.subtitle}</AppText>
              </View>
              <Icon name="chevron-right" size={20} color={colors.outline} />
            </View>
          ))}
        </Card>

        <View className="mt-8">
          <Button label="Sair da conta" icon="log-out" variant="outline" onPress={() => undefined} />
        </View>

        <AppText className="mt-6 text-center text-sm text-outline">
          Pokédex • Versão {config.appVersion}
        </AppText>
      </ScrollView>
    </Screen>
  );
};

/** Card de estatística do perfil. */
const StatCard = ({
  icon,
  tint,
  iconColor,
  value,
  label,
}: {
  icon: IconName;
  tint: string;
  iconColor: string;
  value: number;
  label: string;
}) => (
  <Card className="flex-1 p-4">
    <View className="h-11 w-11 items-center justify-center rounded-control" style={{ backgroundColor: tint }}>
      <Icon name={icon} size={20} color={iconColor} />
    </View>
    <AppText weight="bold" className="mt-3 text-3xl text-ink">
      {value}
    </AppText>
    <AppText className="text-sm text-ink-soft">{label}</AppText>
  </Card>
);
