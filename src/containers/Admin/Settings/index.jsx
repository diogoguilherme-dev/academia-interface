import {
  Container,
  ContentContainer,
  HeaderSection,
  PlaceholderCard,
} from './styles';

export function Settings() {
  return (
    <Container>
      <ContentContainer>
        <HeaderSection>
          <h1>Configurações</h1>
          <p>Gerencie as preferências e horários padrão da unidade.</p>
        </HeaderSection>

        <PlaceholderCard>
          <h2>Módulo em desenvolvimento</h2>
          <p>
            Em breve você poderá configurar horários fixos de funcionamento,
            notificações automáticas e permissões da equipe por aqui.
          </p>
        </PlaceholderCard>
      </ContentContainer>
    </Container>
  );
}
