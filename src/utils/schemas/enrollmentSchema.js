import * as Yup from 'yup';

export const createEnrollmentSchema = Yup.object().shape({
  name: Yup.string().trim().required('O nome é obrigatório.'),
  email: Yup.number()
    .typeError('O valor do plano deve ser um número válido.')
    .positive('O valor do plano deve ser maior que zero.')
    .required('O valor é obrigatório.'),
  /* duration_days: Yup.number()
    .typeError('A duração do plano deve ser um número válido.')
    .positive('A duração do plano deve ser maior que zero.')
    .required('A duraçào do plano é obrigatória.'),
  description: Yup.string().trim().nullable().optional(), */
});

export const enrollmentIdSchema = Yup.string()
  .strict(true)
  .uuid('Matrícula inválida.')
  .required('O ID da matrícula do usuário é obrigatório.');

export const updateEnrollmentSchema = Yup.object({
  plan_id: Yup.string()
    .strict(true)
    .uuid('Selecione um plano válido.')
    .optional(),
  end_date: Yup.date().typeError('Data de vencimento inválida.').optional(),
  active: Yup.boolean().strict(true).optional(),
})
  .strict(true)
  .test(
    'at-least-one-field',
    'Altere pelo menos um dado da matrícula para salvar.',
    (value) =>
      Boolean(
        value?.plan_id ||
        value?.end_date !== undefined ||
        typeof value?.active === 'boolean',
      ),
  );
