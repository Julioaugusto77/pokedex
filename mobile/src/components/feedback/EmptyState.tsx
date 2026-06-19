import { StateView } from './StateView';

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Estado vazio reutilizável (listas sem itens, busca sem resultados). */
export const EmptyState = ({ title, description, actionLabel, onAction }: EmptyStateProps) => (
  <StateView
    icon="archive"
    title={title}
    description={description}
    actionLabel={actionLabel}
    onAction={onAction}
  />
);
