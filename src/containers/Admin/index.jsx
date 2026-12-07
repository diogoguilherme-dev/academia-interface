import {
  Container,
  RightContainer,
  ContentRightContainer,
} from './styles';
import { Overview } from '../../components/Admin/Overview';

export function Admin() {
  return (
    <Container>
      <RightContainer>
        <ContentRightContainer>
          <Overview />
        </ContentRightContainer>
      </RightContainer>
    </Container>
  );
}
