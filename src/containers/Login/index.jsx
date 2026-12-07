import loginImage from '../../assets/login-image-2-edit.jpg';
import { faDumbbell } from '@fortawesome/free-solid-svg-icons';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { api } from '../../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext';

import {
  Container,
  LeftContainer,
  RightContainer,
  InsideContainer,
  ContentInsideContainer,
  Form,
  DownInsideContainerButtons,
  InputLogin,
  Slug,
  LinkHome,
} from './styles';
import { ButtonLogin } from '../../components/ButtonLogin';
import { Logo } from '../../components/Logo';

export function Login() {
  const navigate = useNavigate();
  const { putUserData } = useUser();

  const schema = Yup.object({
    email: Yup.string()
      .email('Digite um email válido')
      .required('O email é obrigatório.'),
    password: Yup.string()
      .min(1, 'A senha é obrigatória.')
      .required('Digite sua senha'),
  }).required();

  const {
    register,
    handleSubmit,
    formState: { errors },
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
    } catch (err) {}
  };
  return (
    <Container>
      <LeftContainer>
        <InsideContainer>
          <ContentInsideContainer>
            <Logo />

            <h3>Bem-vindo de volta!</h3>
            <p>Insira seus dados para acessar sua conta</p>

            <Form onSubmit={handleSubmit(onSubmit)}>
              <InputLogin
                placeholder="Seu e-mail"
                type="email"
                {...register('email')}
              />
              <p className="InputNotice">{errors?.email?.message}</p>

              <InputLogin
                placeholder="Sua senha"
                type="password"
                {...register('password')}
              />
              <p className="InputNotice">{errors?.password?.message}</p>

              <DownInsideContainerButtons>
                <p>Lembre-me</p>

                <p>Esqueceu a sua senha?</p>
              </DownInsideContainerButtons>
              <ButtonLogin type="submit">Entrar</ButtonLogin>
            </Form>
            <p>
              Não tem uma conta? <LinkHome to="/cadastro">Cadastre-se</LinkHome>
            </p>
          </ContentInsideContainer>
        </InsideContainer>
      </LeftContainer>
      <RightContainer>
        <img src={loginImage} alt="imagem-da-academia" />
        <Slug>
          <h1>
            A sua <span>melhor versão</span> e <span>saúde</span> começa aqui.
          </h1>
          <p>
            Foco, saúde e comunidade. Junte-se a nós para transformar seus
            objetivos em realidade.
          </p>
        </Slug>
      </RightContainer>
    </Container>
  );
}
