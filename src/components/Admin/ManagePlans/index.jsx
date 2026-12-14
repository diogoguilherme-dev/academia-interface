import { useState } from 'react';
import { CardPlan } from './CardPlan';
import { ModalNewPlan } from './ModalNewPlan';
import { ModalUpdatePlan } from './ModalUpdatePlan';
import {
  Container,
  ModalOverlay,
  ContentContainer,
  UpContainer,
  Title,
  ButtonModalPlan,
  ContainerCardPlan,
} from './styles';

export function ManagePlans() {
  const [modalNewPlan, setModalNewPlan] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  return (
    <Container>
      {modalNewPlan && (
        <ModalOverlay onClick={() => setModalNewPlan(false)}>
          <ModalNewPlan
            isOpen={modalNewPlan}
            onClose={() => setModalNewPlan(false)}
          />
        </ModalOverlay>
      )}

      {editingPlan && (
        <ModalOverlay onClick={() => setEditingPlan(null)}>
          <ModalUpdatePlan
            isOpen={Boolean(editingPlan)}
            plan={editingPlan}
            onClose={() => setEditingPlan(null)}
          />
        </ModalOverlay>
      )}

      <ContentContainer>
        <UpContainer>
          <Title>
            <h1>Gerenciar Planos</h1>
            <p>Crie, edite e organize os planos disponíveis para os alunos.</p>
          </Title>

          <ButtonModalPlan type="button" onClick={() => setModalNewPlan(true)}>
            <span>+</span> Novo Plano
          </ButtonModalPlan>
        </UpContainer>

        <ContainerCardPlan>
          <CardPlan onEdit={(plan) => setEditingPlan(plan)} />
        </ContainerCardPlan>
      </ContentContainer>
    </Container>
  );
}
