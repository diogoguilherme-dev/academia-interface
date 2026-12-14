import { useUser } from '../../hooks/UserContext';
import { Enrollments } from '../../components/User/Enrollments';
import { Notices } from '../../components/User/Notices';
import { Status } from '../../components/User/Status';
import {
  Container,
  ContentContainer,
  WelcomeContainer,
  CardsGrid,
} from './styles';

export function Home() {
  const { userInfo } = useUser();

  if (!userInfo?.name) return null;

  return (
    <Container>
      <ContentContainer>
        <WelcomeContainer>
          <h1>Olá, {userInfo.name}!</h1>
          <p>Acompanhe o status do seu plano e o movimento da academia.</p>
        </WelcomeContainer>

        <CardsGrid>
          <Enrollments />
          <Status />
        </CardsGrid>

        <Notices />
      </ContentContainer>
    </Container>
  );
}
