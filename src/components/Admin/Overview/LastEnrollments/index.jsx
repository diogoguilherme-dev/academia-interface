import { EnrollmentsCard } from '../../Components/EnrollmentsCard';
import { ContainerLastEnrollments } from '../styles';

import { Container, ContentContainer, Title } from './styles';

export function LastEnrollments({ onSuccess }) {
  return (
    <Container>
      <ContentContainer>
        <Title>
          <h3>Últimas Matrículas</h3>
        </Title>

        <ContainerLastEnrollments>
          <EnrollmentsCard onlyActive onSuccess={onSuccess} />
        </ContainerLastEnrollments>
      </ContentContainer>
    </Container>
  );
}
