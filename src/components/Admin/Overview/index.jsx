import { useState } from 'react';
import { ContentModalDate } from './ContentModalContainer';
import { EnrollmentsInformation } from './EnrollmentsInformation';
import { LastEnrollments } from './LastEnrollments';
import { StatusRealTime } from './StatusRealTime';

import {
  Container,
  ContentContainer,
  ModalDate,
  UpContainer,
  HeroContainer,
  TitleContainer,
  Title,
  Description,
  Find,
  ContainerStatusRealTime,
  ContainerLastEnrollments,
} from './styles';
import { ModalUpdateEnrollment } from '../Components/ModalUpdateEnrollment';

export function Overview() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnrollment, setEditingEnrollment] = useState(null);

  return (
    <Container>
      {isModalOpen && (
        <ModalDate onClick={() => setIsModalOpen(false)}>
          <ContentModalDate onClose={() => setIsModalOpen(false)} />
        </ModalDate>
      )}

      <ContentContainer>
        <HeroContainer>
          <TitleContainer>
            <Title>Visão Geral</Title>
            <Description>
              Controle e estatísticas da academia em tempo real.
            </Description>
          </TitleContainer>
        </HeroContainer>

        <UpContainer>
          <EnrollmentsInformation />
        </UpContainer>

        <ContainerStatusRealTime>
          <StatusRealTime onOpenModal={() => setIsModalOpen(true)} />
        </ContainerStatusRealTime>

        <ContainerLastEnrollments>
          <LastEnrollments
            onEdit={(enrollment) => setEditingUser(enrollment)}
          />
        </ContainerLastEnrollments>
      </ContentContainer>
    </Container>
  );
}
