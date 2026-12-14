import { useState } from 'react';
import { ContentModalDate } from './ContentModalContainer';
import { EnrollmentsInformation } from './EnrollmentsInformation';
import { LastEnrollments } from './LastEnrollments';
import { StatusRealTime } from './StatusRealTime';
import {
  Container,
  ContentContainer,
  ModalOverlay,
  HeroContainer,
  TitleContainer,
  SectionBlock,
} from './styles';

export function Overview() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Container>
      {isModalOpen && (
        <ModalOverlay onClick={() => setIsModalOpen(false)}>
          <ContentModalDate onClose={() => setIsModalOpen(false)} />
        </ModalOverlay>
      )}

      <ContentContainer>
        <HeroContainer>
          <TitleContainer>
            <h1>Visão Geral</h1>
            <p>Controle e estatísticas da academia em tempo real.</p>
          </TitleContainer>
        </HeroContainer>

        <SectionBlock aria-label="Resumo de métricas">
          <EnrollmentsInformation />
        </SectionBlock>

        <SectionBlock aria-label="Controle de movimento e horários">
          <StatusRealTime onOpenModal={() => setIsModalOpen(true)} />
        </SectionBlock>

        <SectionBlock aria-label="Matrículas recentes">
          <LastEnrollments />
        </SectionBlock>
      </ContentContainer>
    </Container>
  );
}
