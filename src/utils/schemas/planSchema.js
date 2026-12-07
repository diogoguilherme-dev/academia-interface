import * as Yup from 'yup';

export const createPlanSchema = Yup.object().shape({
  name: Yup.string().trim().required('O nome é obrigatório.'),
  value: Yup.number()
    .typeError('O valor do plano deve ser um número válido.')
    .positive('O valor do plano deve ser maior que zero.')
    .required('O valor é obrigatório.'),
  duration_days: Yup.number()
    .typeError('A duração do plano deve ser um número válido.')
    .positive('A duração do plano deve ser maior que zero.')
    .required('A duraçào do plano é obrigatória.'),
  description: Yup.string().trim().nullable().optional(),
});

export const updatePlanSchema = Yup.object().shape({
  name: Yup.string().trim(),
  value: Yup.number()
    .typeError('O valor do plano deve ser um número válido.')
    .positive('O valor do plano deve ser maior que zero.')
    .nullable()
    .optional(),
  duration_days: Yup.number()
    .typeError('A duração do plano deve ser um número válido.')
    .positive('A duração do plano deve ser maior que zero.')
    .nullable()
    .optional(),
  description: Yup.string().trim().nullable().optional(),
});
