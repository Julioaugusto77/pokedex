import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { queryKeys } from '@/constants/queryKeys';
import { capturedService } from '@/services/capturedService';
import {
  CreateCapturedPayload,
  UpdateCapturedPayload,
} from '@/types/captured';

/** Lista de pokémon capturados (backend). */
export const useCapturedList = () =>
  useQuery({
    queryKey: queryKeys.captured,
    queryFn: capturedService.list,
  });

/** Detalhe de um capturado específico (usado na tela de edição). */
export const useCapturedDetail = (id?: string) =>
  useQuery({
    queryKey: queryKeys.capturedDetail(id ?? ''),
    queryFn: () => capturedService.getById(id as string),
    enabled: !!id,
  });

/** Cria um novo capturado e invalida a lista. */
export const useCreateCaptured = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCapturedPayload) => capturedService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.captured });
    },
  });
};

/** Atualiza um capturado e invalida lista + detalhe. */
export const useUpdateCaptured = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateCapturedPayload) => capturedService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.captured });
      queryClient.invalidateQueries({ queryKey: queryKeys.capturedDetail(id) });
    },
  });
};

/** Remove um capturado e invalida a lista. */
export const useDeleteCaptured = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => capturedService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.captured });
    },
  });
};
