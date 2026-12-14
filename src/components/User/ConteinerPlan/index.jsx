import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { CardPlan } from '../CardPlan';
import { Container, PlanOptionButton } from './styles';

export function ConteinerPlan() {
  const [plans, setPlans] = useState([]);
  const [selectedPlanId, setSelectedPlanId] = useState(
    () => sessionStorage.getItem('selectedPlan') || '',
  );

  useEffect(() => {
    async function loadPlans() {
      const { data } = await api.get('/plans');
      setPlans(data);
    }

    loadPlans();
  }, []);

  function handleSelectPlan(plan) {
    const planId = String(plan.id);
    setSelectedPlanId(planId);
    sessionStorage.setItem('selectedPlan', planId);
  }

  return (
    <>
      {plans?.length > 0 && (
        <Container role="radiogroup" aria-label="Escolha seu plano">
          {plans.map((plan) => {
            const isSelected = String(plan.id) === selectedPlanId;

            return (
              <PlanOptionButton
                key={plan.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectPlan(plan)}
              >
                <CardPlan
                  title={plan.name}
                  description={plan.description}
                  value={plan.value}
                  selected={isSelected}
                />
              </PlanOptionButton>
            );
          })}
        </Container>
      )}
    </>
  );
}
