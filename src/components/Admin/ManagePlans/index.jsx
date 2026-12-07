import { useState } from 'react';
import { CardPlan } from './CardPlan';
import { ModalNewPlan } from './ModalNewPlan';
import {
  Container,
  ModalContainer,
  ContentContainer,
  UpContainer,
  Title,
  ButtonModalPlan,
  ContainerCardPlan,
} from './styles';
import { ModalUpdatePlan } from './ModalUpdatePlan';

export function ManagePlans() {
  const [modalNewPlan, setModalNewPlan] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  return (
    <Container>
      {modalNewPlan && (
        <ModalContainer onClick={() => setModalNewPlan(false)}>
          <ModalNewPlan
            isOpen={modalNewPlan}
            onClose={() => setModalNewPlan(false)}
          />
        </ModalContainer>
      )}

      {editingPlan && (
        <ModalContainer onClick={() => setEditingPlan(null)}>
          <ModalUpdatePlan
            isOpen={Boolean(editingPlan)}
            plan={editingPlan}
            onClose={() => setEditingPlan(null)}
          />
        </ModalContainer>
      )}

      <ContentContainer>
        <UpContainer>
          <Title>
            <h2>Gerenciar Planos</h2>
            <p>Crei, edite e organize os planos disponíveis para os alunos.</p>
          </Title>

          <ButtonModalPlan onClick={() => setModalNewPlan(true)}>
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
