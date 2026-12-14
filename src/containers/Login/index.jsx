import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import loginImage from '../../assets/login-image-2-edit.jpg';
import { api } from '../../services/api';
import { useUser } from '../../hooks/UserContext';
import { ButtonLogin } from '../../components/User/ButtonLogin';
import { Logo } from '../../components/Logo';
import {
  Container,
  LeftContainer,
  ContentInsideContainer,
  HeaderGroup,
  Form,
  FieldGroup,
  InputLogin,
  DownInsideContainerButtons,
  RememberLabel,
  ForgotPasswordButton,
  FooterText,
  LinkHome,
  RightContainer,
  Slug,
} from './styles';

const schema = Yup.object({
  email: Yup.string()
    .email('Digite um email válido')
    .required('O email é obrigatório.'),
  password: Yup.string()
    .min(1, 'A senha é obrigatória.')
    .required('Digite sua senha'),
}).required();

export function Login() {
  const navigate = useNavigate();
  const { putUserData } = useUser();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const { data: userData } = await toast.promise(
        api.post('/sessions', {
          email: data.email,
          password: data.password,
        }),
        {
          pending: 'Validando seus dados...',
          success: {
            render() {
              setTimeout(() => {
                if (userData?.admin) {
                  navigate('/admin/dashboard');
                } else {
                  navigate('/');
                }
              }, 2000);
              return 'Seja muito bem-vindo(a)!';
            },
          },
          error: {
            render({ data: err }) {
              if (
                err.response?.status === 400 ||
                err.response?.status === 401
              ) {
                return 'Email ou senha incorretos.';
              }
              return 'Falha no sistema. Tente novamente!';
            },
          },
        },
      );
      putUserData(userData);
    } catch {}
  };

  return (
    <Container>
      <LeftContainer>
        <ContentInsideContainer>
          <Logo />

          <HeaderGroup>
            <h1>Bem-vindo de volta!</h1>
            <p>Insira seus dados para acessar sua conta</p>
          </HeaderGroup>

          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              <InputLogin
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
              <InputLogin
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

            <DownInsideContainerButtons>
              <RememberLabel>
                <input type="checkbox" defaultChecked />
                <span>Lembre-me</span>
              </RememberLabel>

              <ForgotPasswordButton
                type="button"
                onClick={() =>
                  toast.info('Recuperação de senha estará disponível em breve.')
                }
              >
                Esqueceu a sua senha?
              </ForgotPasswordButton>
            </DownInsideContainerButtons>

            <ButtonLogin type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </ButtonLogin>
          </Form>

          <FooterText>
            Não tem uma conta? <LinkHome to="/cadastro">Cadastre-se</LinkHome>
          </FooterText>
        </ContentInsideContainer>
      </LeftContainer>

      <RightContainer aria-label="Apresentação Forge Gym">
        <img src={loginImage} alt="Ambiente de treino da Forge Gym" />
        <Slug>
          <h2>
            A sua <span>melhor versão</span> e <span>saúde</span> começa aqui.
          </h2>
          <p>
            Foco, saúde e comunidade. Junte-se a nós para transformar seus
            objetivos em realidade.
          </p>
        </Slug>
      </RightContainer>
    </Container>
  );
}
