import * as Yup from 'yup';

export const userIdSchema = Yup.string()
  .strict(true)
  .uuid('Usuário inválido.')
  .required('O ID do usuário é obrigatório.');

export const updateUpdateSchema = Yup.object()
  .shape({
    name: Yup.string()
      .test(
        'is-string',
        'O nome deve ser um texto válido.',
        (value) => value === undefined || typeof value === 'string',
      )
      .trim()
      .min(3, 'O nome deve ter pelo menos 3 caracteres.')
      .max(60, 'O nome deve ter no máximo 60 caracteres.')
      .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/, 'O nome deve conter apenas letras.')
      .optional(),
    email: Yup.string()
      .test(
        'is-string',
        'O e-mail deve ser um texto válido.',
        (value) => value === undefined || typeof value === 'string',
      )
      .trim()
      .lowercase()
      .email('Insira um endereço de e-mail válido.')
      .max(150, 'O e-mail deve ter no máximo 150 caracteres.')
      .optional(),
  })
  .test(
    'at-least-one-field',
    'Altere pelo menos o nome ou o e-mail para salvar.',
    (value) => Boolean(value?.name || value?.email),
  );

export const bulkDeleteUsersSchema = Yup.object({
  ids: Yup.array()
    .strict(true)
    .of(userIdSchema)
    .min(1, 'Selecione pelo menos um usuário para excluir.')
    .max(100, 'Você pode excluir no máximo 100 usuários por vez.')
    .test(
      'unique-ids',
      'A lista contém usuários duplicados',
      (list) => !list || new Set(list).size === list.length,
    )
    .required('A lista de usuários é obrigatória.'),
}).strict(true);
