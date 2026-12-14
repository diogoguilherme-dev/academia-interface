import { EnrollmentsCard } from '../../Components/EnrollmentsCard';
import { Container, ContentContainer, Title, TableArea } from './styles';

export function LastEnrollments({ onSuccess }) {
  return (
    <Container>
      <ContentContainer>
        <Title>
          <h2>Últimas Matrículas</h2>
        </Title>
        <TableArea>
          <EnrollmentsCard onlyActive onSuccess={onSuccess} />
        </TableArea>
      </ContentContainer>
    </Container>
  );
}
