import { zodResolver } from '@hookform/resolvers/zod';
import { ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { CapturedFormValues, capturedFormSchema } from '@/utils/validation';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/form/FormField';
import { LevelStepper } from '@/components/form/LevelStepper';
import { TextField } from '@/components/form/TextField';

interface CapturedFormProps {
  defaultValues?: Partial<CapturedFormValues>;
  submitLabel: string;
  submitting?: boolean;
  onSubmit: (values: CapturedFormValues) => void;
  /** Slot para ações extras abaixo do botão (ex.: excluir, cancelar). */
  footer?: ReactNode;
}

const FALLBACK: CapturedFormValues = { nickname: '', level: 5, notes: '' };

/**
 * Formulário reutilizável de captura/edição (apelido, nível, observações).
 * Concentra a validação com Zod + React Hook Form para que as telas
 * fiquem livres de lógica de formulário.
 */
export const CapturedForm = ({
  defaultValues,
  submitLabel,
  submitting,
  onSubmit,
  footer,
}: CapturedFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CapturedFormValues>({
    resolver: zodResolver(capturedFormSchema),
    defaultValues: { ...FALLBACK, ...defaultValues },
  });

  return (
    <View className="gap-5">
      <Controller
        control={control}
        name="nickname"
        render={({ field: { value, onChange, onBlur } }) => (
          <FormField label="Apelido" error={errors.nickname?.message}>
            <TextField
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Ex: Charmy"
              hasError={!!errors.nickname}
              maxLength={40}
            />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="level"
        render={({ field: { value, onChange } }) => (
          <FormField label="Nível" error={errors.level?.message}>
            <LevelStepper value={value} onChange={onChange} hasError={!!errors.level} />
          </FormField>
        )}
      />

      <Controller
        control={control}
        name="notes"
        render={({ field: { value, onChange, onBlur } }) => (
          <FormField label="Observações" error={errors.notes?.message}>
            <TextField
              value={value ?? ''}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Onde foi encontrado? Qual o temperamento?"
              hasError={!!errors.notes}
              multiline
              maxLength={500}
            />
          </FormField>
        )}
      />

      <View className="mt-2 gap-3">
        <Button
          label={submitLabel}
          icon="check"
          loading={submitting}
          onPress={handleSubmit(onSubmit)}
        />
        {footer}
      </View>
    </View>
  );
};
