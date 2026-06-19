import { QueryClient } from '@tanstack/react-query';

/**
 * Instância única do QueryClient com defaults sensatos para mobile.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60,
    },
  },
});
