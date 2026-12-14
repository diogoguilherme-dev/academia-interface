import { EnrollmentsCard } from '../Components/EnrollmentsCard';
import {
  Container,
  ContentContainer,
  TitleContainer,
  EnrollmentsSection,
} from './styles';

export function UsersAndEnrollments() {
  return (
    <Container>
      <ContentContainer>
        <TitleContainer>
          <h1>Alunos & Matrículas</h1>
          <p>Controle, pesquisa e cadastro de alunos.</p>
        </TitleContainer>

        <EnrollmentsSection aria-label="Lista de alunos e matrículas">
          <EnrollmentsCard onlyActive={false} />
        </EnrollmentsSection>
      </ContentContainer>
    </Container>
  );
}
