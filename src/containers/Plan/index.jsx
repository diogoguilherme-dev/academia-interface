import loginImage from '../../assets/login-image-2-edit.jpg';
import { faDumbbell } from '@fortawesome/free-solid-svg-icons';
import {
  Container,
  LeftContainer,
  RightContainer,
  InsideContainer,
  ContentInsideContainer,
  CardsPlansConteiner,
  IconTitle,
  DumbbellIcon,
  Slug,
  LinkLogin,
  Buttonplan,
} from './styles';
import { ConteinerPlan } from '../../components/ConteinerPlan';
import { api } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export function Plan() {
  const navigate = useNavigate();

  const id = sessionStorage.getItem('user_id');

  function selectedPlan() {
    const selectedPlanId = sessionStorage.getItem('selectedPlan');

    if (!selectedPlanId) {
      return;
    }
    try {
      async function loadPlan(id, planReceived) {
        const EnrollmentData = await api.post(
          '/enrollments',
          {
            user_id: id,
            plan_id: planReceived,
          },
          {
            validateStatus: () => true,
          },
        );

        if (EnrollmentData.status === 200 || 201) {
          setTimeout(() => {
            navigate('/login');
          }, 3000);
          toast.success('Conta criada com sucesso! Efetue seu login!');
          sessionStorage.clear();
        } else if (EnrollmentData.status === 400) {
          toast.error('Usuário ou plano não encontrado');
        } else {
          throw new Error();
        }
      }

      loadPlan(id, selectedPlanId);
    } catch (err) {
      toast.error('Falha no sistema. Recarreguei a página e tente novamente.');
    }
  }

  return (
    <Container>
      <LeftContainer>
        <InsideContainer>
          <ContentInsideContainer>
            <IconTitle>
              <DumbbellIcon icon={faDumbbell} />
              <h1>
                FORGE <span>GYM</span>
              </h1>
            </IconTitle>
            <h3>
              Bem-vindo a <br /> FORCE <span>GYM</span>
            </h3>
            <p>Insira seus dados para criar sua conta:</p>

            <CardsPlansConteiner>
              <ConteinerPlan />
            </CardsPlansConteiner>

            <Buttonplan onClick={selectedPlan}>Avançar</Buttonplan>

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
