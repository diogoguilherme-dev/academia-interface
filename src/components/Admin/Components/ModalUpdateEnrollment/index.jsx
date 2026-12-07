import { toast } from 'react-toastify';
import { useEnrollmentContext } from '../../../../hooks/EnrollmentContext';
import { usePlans } from '../../../../hooks/PlanContext';
import {
  Container,
  Title,
  ContainerInput,
  ContentContainerInputs,
  Inputs,
  ContainerSaveButton,
  PlansGrid,
  PlanOptionCard,
  PlanInfo,
  CardPlanHeader,
  PlanChangeNotice,
  ContainerPlans,
} from './styles';
import { useEffect, useState } from 'react';
import { valueFormatter } from '../../../../utils/valueFormatter';

export function ModalUpdateEnrollment({ isOpen, onClose, enrollment }) {
  const { updateEnrollment, updateStudentUser } = useEnrollmentContext();
  const { plans, fetchPlans } = usePlans();

  const currentPlanId = enrollment?.plan?.id || enrollment?.plan_id || '';

  const [name, setName] = useState(enrollment.user?.name, '');
  const [email, setEmail] = useState(enrollment.user?.email, '');
  //const [password, setPassword] = useState('');
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchPlans();
    }
  }, [isOpen, fetchPlans]);

  useEffect(() => {
    if (enrollment) {
      setName(enrollment.user?.name || '');
      setEmail(enrollment.user?.email || '');
      setSelectedPlanId(enrollment.plan?.id || enrollment.plan_id || '');
    }
  }, [enrollment]);

  if (!isOpen || !enrollment) return null;

  const currentPlan = plans.find((p) => p.id === currentPlanId);
  const selectedPlan = plans.find((p) => p.id === selectedPlanId);
  const hasPlanChanged = Boolean(
    selectedPlanId && selectedPlanId !== currentPlanId,
  );

  function getPlanChangeType(plan) {
    if (!currentPlan || plan.id === currentPlan.id) return null;
    if (
      Number(plan.value) > Number(currentPlan.value) ||
      plan.duration_days > currentPlan.duration_days
    ) {
      return 'upgrade';
    }

    return 'downgrade';
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const hasUserChanged =
      trimmedName !== (enrollment.user?.name || '') ||
      trimmedEmail !== (enrollment.user?.email || '');

    if (!hasUserChanged && !hasPlanChanged) {
      onClose();
      return;
    }

    try {
      setIsSubmitting(true);

      if (hasUserChanged) {
        const userId = enrollment.user?.id || enrollment.user_id;
        const userOk = await updateStudentUser(userId, {
          name: trimmedName,
          email: trimmedEmail,
        });
        if (!userOk) return;
      }

      if (hasPlanChanged) {
        const enrollmentOk = await updateEnrollment(enrollment.id, {
          plan_id: selectedPlanId,
        });

        if (!enrollmentOk) return;
      } else if (hasUserChanged) {
        toast.success('Dados do aluno atualizados com sucesso!');
      }

      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container
      as="form"
      onClick={(e) => e.stopPropagation()}
      onSubmit={handleSubmit}
    >
      <Title>
        <h3>Atualizar Usuário ( {enrollment.user?.name} )</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          x
        </button>
      </Title>
      <ContainerInput>
        <p>Nome do Aluno </p>
        <ContentContainerInputs>
          <Inputs
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </ContentContainerInputs>
      </ContainerInput>

      <ContainerInput>
        <p>Email do Aluno </p>
        <ContentContainerInputs>
          <Inputs
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </ContentContainerInputs>
      </ContainerInput>

      <ContainerPlans>
        <p>Plano do Aluno </p>
        <PlansGrid>
          {plans.map((plan) => {
            const isCurrent = plan.id === currentPlanId;
            const isSelected = plan.id === selectedPlanId;
            const changeType = getPlanChangeType(plan);

            return (
              <PlanOptionCard
                key={plan.id}
                type="button"
                $isSelected={isSelected}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                <PlanInfo>
                  <CardPlanHeader>
                    <strong>{plan.name}</strong>
                    {isCurrent && <span className="badge current">Atual</span>}
                    {!isCurrent && changeType === 'upgrade' && (
                      <span className="badge upgrade">Upgrade</span>
                    )}
                    {!isCurrent && changeType === 'downgrade' && (
                      <span className="badge downgrade">Downgrade</span>
                    )}
                  </CardPlanHeader>
                  <small>{plan.duration_days} dias de acesso</small>
                </PlanInfo>
                <span className="plan-price">{valueFormatter(plan.value)}</span>
              </PlanOptionCard>
            );
          })}
        </PlansGrid>
      </ContainerPlans>

      {hasPlanChanged && selectedPlan && (
        <PlanChangeNotice>
          Ao salvar, a assinatura mudará para{' '}
          <strong>{selectedPlan.name}</strong> com novo ciclo de{' '}
          <strong>{selectedPlan.duration_days} dias</strong> a partir de hoje.
        </PlanChangeNotice>
      )}

      <ContainerSaveButton>
        <button type="button" onClick={onClose} className="cancel-button">
          Cancelar
        </button>
        <button type="submit" disabled={isSubmitting} className="save-button">
          {isSubmitting ? 'Salvando...' : 'Salvar Plano'}
        </button>
      </ContainerSaveButton>
    </Container>
  );
}
