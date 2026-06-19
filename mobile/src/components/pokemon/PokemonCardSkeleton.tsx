import { View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

/**
 * Placeholder de carregamento de um card da grade da Home.
 */
export const PokemonCardSkeleton = () => (
  <Card className="p-3">
    <Skeleton width="100%" height={120} radius={18} />
    <View className="mt-3 gap-2">
      <Skeleton width="40%" height={10} />
      <Skeleton width="70%" height={18} />
      <Skeleton width="50%" height={20} radius={999} />
    </View>
  </Card>
);
