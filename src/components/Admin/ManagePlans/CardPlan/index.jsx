import { useEffect } from 'react';
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { usePlans } from '../../../../hooks/PlanContext';
import { valueFormatter } from '../../../../utils/valueFormatter';
import {
  Container,
  WrapperContainerPlan,
  PlanCardItem,
  ContentContainer,
  ContainerAlignButtons,
  ContainerActions,
  Value,
  ActionButton,
  PenToSquareIcon,
  TrashCanIcon,
  EmptyMessage,
} from './styles';

export function CardPlan({ onEdit }) {
  const { plans, loading, fetchPlans, deletePlan } = usePlans();

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  return (
    <Container>
      <h2>Planos ativos ({plans.length})</h2>

      {loading && plans.length === 0 ? (
        <EmptyMessage>Carregando planos...</EmptyMessage>
      ) : plans.length === 0 ? (
        <EmptyMessage>Nenhum plano cadastrado até o momento.</EmptyMessage>
      ) : (
        <WrapperContainerPlan>
          {plans.map((plan) => (
            <PlanCardItem key={plan.id}>
              <ContentContainer>
                <ContainerAlignButtons>
                  <h3>
                    {plan.name} ({plan.duration_days} dias)
                  </h3>

                  <ContainerActions>
                    <ActionButton
                      type="button"
                      className="edit"
                      title="Editar plano"
                      aria-label={`Editar plano ${plan.name}`}
                      onClick={() => onEdit(plan)}
                    >
                      <PenToSquareIcon icon={faPenToSquare} />
                    </ActionButton>
                    <ActionButton
                      type="button"
                      className="delete"
                      title="Excluir plano"
                      aria-label={`Excluir plano ${plan.name}`}
                      onClick={() => deletePlan(plan.id)}
                    >
                      <TrashCanIcon icon={faTrashCan} />
                    </ActionButton>
                  </ContainerActions>
                </ContainerAlignButtons>

                <Value>{valueFormatter(plan.value)}</Value>
                <p>{plan.description || 'Sem descrição cadastrada.'}</p>
              </ContentContainer>
            </PlanCardItem>
          ))}
        </WrapperContainerPlan>
      )}
    </Container>
  );
}
