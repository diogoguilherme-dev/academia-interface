import loginImage from '../../assets/login-image-2-edit.jpg';
import { faDumbbell } from '@fortawesome/free-solid-svg-icons';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  Container,
  LeftContainer,
  RightContainer,
  InsideContainer,
  ContentInsideContainer,
  IconTitle,
  Form,
  DumbbellIcon,
  DownInsideContainerButtons,
  InputRegister,
  Slug,
  LinkLogin,
} from './styles';
import { ButtonLogin } from '../../components/ButtonLogin';
import { api } from '../../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../../components/Logo';

export function Register() {
  const navigate = useNavigate();

  const schema = Yup.object({
    cpf: Yup.string().required('Insira seu cpf'),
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

  const {
    register,
    handleSubmit,
    formState: { errors },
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
        setTimeout(() => {
          navigate('/plano');
        }, 3000);
        toast.success('Tudo certo! Continue e selecione seu plano.');
        sessionStorage.setItem('user_id', id);
      } else if (userData.status === 409) {
        toast.error('Email ou CPF ja cadastrado.');
      } else {
        throw new Error();
      }
    } catch (error) {
      toast.error('Falha no sistema. Recarreguei a página e tente novamente.');
    }
  };
  return (
    <Container>
      <LeftContainer>
        <InsideContainer>
          <ContentInsideContainer>
            <Logo />

            <h3>
              Bem-vindo a <br /> FORCE <span>GYM</span>
            </h3>
            <p>Insira seus dados para criar sua conta:</p>

            <Form onSubmit={handleSubmit(onSubmit)}>
              <InputRegister
                placeholder="Seu cpf"
                type="text"
                {...register('cpf')}
              />
              <p className="InputNotice">{errors?.cpf?.message}</p>

              <InputRegister
                placeholder="Seu nome completo"
                type="text"
                {...register('name')}
              />
              <p className="InputNotice">{errors?.name?.message}</p>

              <InputRegister
                placeholder="Seu e-mail"
                type="email"
                {...register('email')}
              />
              <p className="InputNotice">{errors?.email?.message}</p>

              <InputRegister
                placeholder="Sua senha"
                type="password"
                {...register('password')}
              />
              <p className="InputNotice">{errors?.password?.message}</p>

              <InputRegister
                placeholder="Confirme sua senha"
                type="password"
                {...register('confirmPassword')}
              />
              <p className="InputNotice">{errors?.confirmPassword?.message}</p>

              <DownInsideContainerButtons>
                <p>Lembre-me</p>

                <p>Esqueceu a sua senha?</p>
              </DownInsideContainerButtons>
              <ButtonLogin type="submit">Avançar</ButtonLogin>
            </Form>
            <p>
              Ja tem conta?
              <LinkLogin to="/login">Entre na sua conta</LinkLogin>
            </p>
          </ContentInsideContainer>
        </InsideContainer>
      </LeftContainer>
      <RightContainer>
        <img src={loginImage} alt="imagem-da-academia" />
        <Slug>
          <h1>
            A jornada para o <br />
            <span> seu auge</span> começa com o <span>primeiro passo.</span>
          </h1>
          <p>
            Escolha seu plano, defina suas metas e tenha acesso a treinos e
            acompanhamento profissional completo.
          </p>
        </Slug>
      </RightContainer>
    </Container>
  );
}
