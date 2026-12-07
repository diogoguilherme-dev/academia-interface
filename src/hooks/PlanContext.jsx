import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';

import { api } from '../services/api';
import { toast } from 'react-toastify';
import {
  createPlanSchema,
  updatePlanSchema,
} from '../utils/schemas/planSchema';
import * as Yup from 'yup';

const PlanContext = createContext({});

export function PlanProvider({ children }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);

  const hasFetched = useRef(false);
  const isFetching = useRef(false);

  const fetchPlans = useCallback(async (force = false) => {
    if (hasFetched.current && !force) return;

    if (isFetching.current) return;

    try {
      isFetching.current = true;
      setLoading(true);

      const response = await api.get('/plans');
      setPlans(response.data);
      hasFetched.current = true;
    } catch (error) {
      toast.error('Erro ao carregar os planos.');
    } finally {
      isFetching.current = false;
      setLoading(false);
    }
  }, []);

  async function createPlan(planData) {
    try {
      const validatedData = await createPlanSchema.validate(planData, {
        abortEarly: false,
        stripUnknown: true,
      });

      const response = await api.post('/plans', validatedData);

      setPlans((prevPlans) => [...prevPlans, response.data]);
      toast.success('Plano criado com sucesso!');
      return true;
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        error.errors.forEach((err) => toast.error(err));
        return false;
      }

      const message =
        error.response?.data?.error ||
        'Não foi possível salvar o plano. Tente novamente.';
      toast.error(message);
    }
  }

  async function updatePlan(id, dataPlan) {
    try {
      const validatedData = await updatePlanSchema.validate(dataPlan, {
        abortEarly: false,
        stripUnknown: true,
      });

      const response = await api.put(`/plans/${id}`, validatedData);

      setPlans((prevPlans) =>
        prevPlans.map((plan) => (plan.id === id ? response.data : plan)),
      );
      toast.success('Plano atualizado com sucesso!');
      return true;
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        error.errors.forEach((err) => toast.error(err));
        return false;
      }

      const message =
        error.response?.data?.error ||
        'Não foi possível atualizar o plano. Tente novamente.';
      toast.error(message);
    }
  }

  async function deletePlan(id) {
    try {
      await api.delete(`/plans/${id}`);
      setPlans((prevPlans) => prevPlans.filter((plan) => plan.id !== id));
      toast.success('Plano deletado com sucesso!');
    } catch (error) {
      const message = error.response?.data?.error || 'Erro ao excluir plano.';
      toast.error(message);
    }
  }

  return (
    <PlanContext.Provider
      value={{
        plans,
        loading,
        fetchPlans,
        createPlan,
        updatePlan,
        deletePlan,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlans() {
  const context = useContext(PlanContext);

  if (!context) {
    throw new Error('usePlans deve ser usado dentro de um PlanProvider');
  }

  return context;
}
