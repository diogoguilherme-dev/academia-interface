import {
  Container,
  ContentContainer,
  TitleContainer,
  Enrollments,
} from './styles';
import { useEnrollments } from '../../../hooks/useEnrollments';
import { EnrollmentsCard } from '../Components/EnrollmentsCard';

export function UsersAndEnrollments() {
  return (
    <Container>
      <ContentContainer>
        <TitleContainer>
          <h1>Alunos & Matrículas </h1>
          <p>Controle, pesquisa e cadastro de alunos.</p>
        </TitleContainer>

        <Enrollments>
          <EnrollmentsCard onlyActive={false}/>
        </Enrollments>
      </ContentContainer>
    </Container>
  );
}
