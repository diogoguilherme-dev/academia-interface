import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';
import {
  Container,
  WrapperContainerPlan,
  ContainerPlan,
  ContentContainer,
  ContainerAlignButtons,
  ContainerActions,
  Value,
  ActionButton,
  PenToSquareIcon,
  TrashCanIcon,
} from './styles';
import { useEffect } from 'react';
import { usePlans } from '../../../../hooks/PlanContext';
import { valueFormatter } from '../../../../utils/valueFormatter';

export function CardPlan({ onEdit }) {
  const { plans, loading, fetchPlans, deletePlan } = usePlans();

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  return (
    <>
      <Container>
        <h3>Planos ativos ( {plans.length} )</h3>
        <WrapperContainerPlan>
          {plans &&
            plans.map((plan) => (
              <ContainerPlan key={plan.id}>
                <ContentContainer>
                  <ContainerAlignButtons>
                    <h3>
                      {plan.name} ( {plan.duration_days} dias)
                    </h3>

                    <ContainerActions>
                      <ActionButton
                        className="edit"
                        title="Editar aluno"
                        onClick={() => onEdit(plan)}
                      >
                        <PenToSquareIcon icon={faPenToSquare} />
                      </ActionButton>
                      <ActionButton
                        className="delete"
                        title="Excluir aluno"
                        onClick={() => deletePlan(plan.id)}
                      >
                        <TrashCanIcon icon={faTrashCan} />
                      </ActionButton>
                    </ContainerActions>
                  </ContainerAlignButtons>
                  <Value>{valueFormatter(plan.value)}</Value>
                  <p>{plan.description}</p>
                </ContentContainer>
              </ContainerPlan>
            ))}
        </WrapperContainerPlan>
      </Container>
    </>
  );
}
