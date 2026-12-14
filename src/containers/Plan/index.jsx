import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import loginImage from '../../assets/login-image-2-edit.jpg';
import { ConteinerPlan } from '../../components/User/ConteinerPlan';
import { ButtonLogin } from '../../components/User/ButtonLogin';
import { Logo } from '../../components/Logo';
import { api } from '../../services/api';
import {
  Container,
  LeftContainer,
  ContentInsideContainer,
  HeaderGroup,
  CardsPlansContainer,
  FooterText,
  LinkLogin,
  RightContainer,
  Slug,
} from './styles';

export function Plan() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleConfirmPlan() {
    if (isSubmitting) return;

    const userId = sessionStorage.getItem('user_id');
    const selectedPlanId = sessionStorage.getItem('selectedPlan');

    if (!userId) {
      toast.warn('Finalize o cadastro primeiro para escolher um plano.');
      navigate('/cadastro');
      return;
    }

    if (!selectedPlanId) {
      toast.warn('Selecione um plano antes de avançar.');
      return;
    }

    try {
      setIsSubmitting(true);
      const enrollmentResponse = await api.post(
        '/enrollments',
        {
          user_id: userId,
          plan_id: selectedPlanId,
        },
        {
          validateStatus: () => true,
        },
      );

      if (
        enrollmentResponse.status === 200 ||
        enrollmentResponse.status === 201
      ) {
        sessionStorage.removeItem('user_id');
        sessionStorage.removeItem('selectedPlan');
        toast.success('Conta criada com sucesso! Efetue seu login!');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else if (enrollmentResponse.status === 400) {
        toast.error('Usuário ou plano não encontrado.');
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Falha no sistema. Recarregue a página e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Container>
      <LeftContainer>
        <ContentInsideContainer>
          <Logo />

          <HeaderGroup>
            <h1>
              Escolha seu plano na <br />
              FORGE <span>GYM</span>
            </h1>
            <p>Selecione a opção ideal para começar seus treinos:</p>
          </HeaderGroup>

          <CardsPlansContainer>
            <ConteinerPlan />
          </CardsPlansContainer>

          <ButtonLogin
            type="button"
            disabled={isSubmitting}
            onClick={handleConfirmPlan}
          >
            {isSubmitting ? 'Finalizando...' : 'Avançar'}
          </ButtonLogin>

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
