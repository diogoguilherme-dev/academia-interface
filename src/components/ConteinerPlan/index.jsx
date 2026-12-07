import { api } from '../../services/api';

import { useEffect, useState } from 'react';
import { Conteiner, ConteinerCardsPlan } from './styles';
import { CardPlan } from '../CardPlan';

export function ConteinerPlan() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    async function loadPlans() {
      const { data } = await api.get('/plans');

      setPlans(data);
    }

    loadPlans();
  }, []);

  function planoSelecionado(plan) {
    sessionStorage.setItem('selectedPlan', plan.id);
  }
  return (
    <>
      {plans && (
        <Conteiner>
          {plans.map((plan) => (
            <ConteinerCardsPlan
              key={plan.id}
              onClick={() => planoSelecionado(plan)}
            >
              <CardPlan
                title={plan.name}
                description={plan.description}
                value={plan.value}
              />
            </ConteinerCardsPlan>
          ))}
        </Conteiner>
      )}
    </>
  );
}
