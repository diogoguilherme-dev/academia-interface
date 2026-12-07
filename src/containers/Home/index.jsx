import { useUser } from '../../hooks/UserContext';
import { Enrollments } from '../../components/Enrollments';
import { Notices } from '../../components/Notices';
import { Status } from '../../components/Status';
import {
  Container,
  ContentContainer,
  WelcomeContainer,
  UpInsideContentContainer,
} from './styles';

export function Home() {
  const { userInfo } = useUser();

  return (
    <>
      {userInfo.name && (
        <Container>
          <ContentContainer>
            <WelcomeContainer>
              <h1>Olá, {userInfo.name}!</h1>
              <p>Acompanhe o status do seu plano e o movimento da academia.</p>
            </WelcomeContainer>
            <UpInsideContentContainer>
              <Enrollments />
              <Status />
            </UpInsideContentContainer>
            <Notices />
          </ContentContainer>
        </Container>
      )}
    </>
  );
}
