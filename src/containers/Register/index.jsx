import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import loginImage from '../../assets/login-image-2-edit.jpg';
import { ButtonLogin } from '../../components/User/ButtonLogin';
import { Logo } from '../../components/Logo';
import { api } from '../../services/api';
import {
  Container,
  LeftContainer,
  ContentInsideContainer,
  HeaderGroup,
  Form,
  FieldGroup,
  InputRegister,
  FooterText,
  LinkLogin,
  RightContainer,
  Slug,
} from './styles';

const schema = Yup.object({
  cpf: Yup.string().required('Insira seu CPF'),
  name: Yup.string().required('Insira seu nome'),
  email: Yup.string()
    .email('Digite um email válido')
    .required('O email é obrigatório'),
  password: Yup.string()
    .min(6, 'Sua senha deve conter no mínimo 6 caracteres')
    .required('Digite sua senha'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'As senhas devem ser iguais.')
    .required('As senhas devem ser iguais.'),
}).required();

export function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const userData = await api.post(
        'users',
        {
          cpf: data.cpf,
          name: data.name,
          email: data.email,
          password: data.password,
          confirmPassword: data.confirmPassword,
        },
        {
          validateStatus: () => true,
        },
      );

      const {
        data: { id },
      } = userData;

      if (userData.status === 200 || userData.status === 201) {
        sessionStorage.setItem('user_id', id);
        toast.success('Tudo certo! Continue e selecione seu plano.');
        setTimeout(() => {
          navigate('/plano');
        }, 2000);
      } else if (userData.status === 409) {
        toast.error('Email ou CPF já cadastrado.');
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Falha no sistema. Recarregue a página e tente novamente.');
    }
  };

  return (
    <Container>
      <LeftContainer>
        <ContentInsideContainer>
          <Logo />

          <HeaderGroup>
            <h1>
              Bem-vindo à <br />
              FORGE <span>GYM</span>
            </h1>
            <p>Insira seus dados para criar sua conta:</p>
          </HeaderGroup>

          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              <InputRegister
                placeholder="Seu CPF"
                type="text"
                aria-label="Seu CPF"
                aria-invalid={Boolean(errors?.cpf)}
                {...register('cpf')}
              />
              {errors?.cpf?.message && (
                <p className="input-notice" role="alert">
                  {errors.cpf.message}
                </p>
              )}
            </FieldGroup>

            <FieldGroup>
              <InputRegister
                placeholder="Seu nome completo"
                type="text"
                aria-label="Seu nome completo"
                aria-invalid={Boolean(errors?.name)}
                {...register('name')}
              />
              {errors?.name?.message && (
                <p className="input-notice" role="alert">
                  {errors.name.message}
                </p>
              )}
            </FieldGroup>

            <FieldGroup>
              <InputRegister
                placeholder="Seu e-mail"
                type="email"
                aria-label="Seu e-mail"
                aria-invalid={Boolean(errors?.email)}
                {...register('email')}
              />
              {errors?.email?.message && (
                <p className="input-notice" role="alert">
                  {errors.email.message}
                </p>
              )}
            </FieldGroup>

            <FieldGroup>
              <InputRegister
                placeholder="Sua senha"
                type="password"
                aria-label="Sua senha"
                aria-invalid={Boolean(errors?.password)}
                {...register('password')}
              />
              {errors?.password?.message && (
                <p className="input-notice" role="alert">
                  {errors.password.message}
                </p>
              )}
            </FieldGroup>

            <FieldGroup>
              <InputRegister
                placeholder="Confirme sua senha"
                type="password"
                aria-label="Confirme sua senha"
                aria-invalid={Boolean(errors?.confirmPassword)}
                {...register('confirmPassword')}
              />
              {errors?.confirmPassword?.message && (
                <p className="input-notice" role="alert">
                  {errors.confirmPassword.message}
                </p>
              )}
            </FieldGroup>

            <ButtonLogin type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Cadastrando...' : 'Avançar'}
            </ButtonLogin>
          </Form>

          <FooterText>
            Já tem conta? <LinkLogin to="/login">Entre na sua conta</LinkLogin>
          </FooterText>
        </ContentInsideContainer>
      </LeftContainer>

      <RightContainer aria-label="Apresentação Forge Gym">
        <img src={loginImage} alt="Ambiente de treino da Forge Gym" />
        <Slug>
          <h2>
            A jornada para o <br />
            <span>seu auge</span> começa com o <span>primeiro passo.</span>
          </h2>
          <p>
            Escolha seu plano, defina suas metas e tenha acesso a treinos e
            acompanhamento profissional completo.
          </p>
        </Slug>
      </RightContainer>
    </Container>
  );
}
