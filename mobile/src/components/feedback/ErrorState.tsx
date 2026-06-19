import { StateView } from './StateView';

interface ErrorStateProps {
  description?: string;
  onRetry?: () => void;
}

/** Estado de erro reutilizável com botão de "Tentar novamente". */
export const ErrorState = ({ description, onRetry }: ErrorStateProps) => (
  <StateView
    icon="zap"
    title="Algo deu errado"
    description={description ?? 'Não foi possível carregar os dados. Verifique sua conexão.'}
    actionLabel={onRetry ? 'Tentar novamente' : undefined}
    onAction={onRetry}
  />
);
