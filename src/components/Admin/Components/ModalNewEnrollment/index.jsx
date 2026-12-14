import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useEnrollmentContext } from '../../../../hooks/EnrollmentContext';
import { usePlans } from '../../../../hooks/PlanContext';
import { api } from '../../../../services/api';
import { valueFormatter } from '../../../../utils/valueFormatter';
import {
  ModalForm,
  Title,
  FieldGroup,
  PasswordGrid,
  Inputs,
  ContainerPlans,
  PlansGrid,
  PlanOptionCard,
  PlanInfo,
  CardPlanHeader,
  ContainerSaveButton,
} from './styles';

export function ModalNewEnrollment({ isOpen, onClose, onSuccess }) {
  const { fetchEnrollments } = useEnrollmentContext();
  const { plans, fetchPlans } = usePlans();

  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchPlans();
    }
  }, [isOpen, fetchPlans]);

  if (!isOpen) return null;

  function resetForm() {
    setName('');
    setCpf('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setSelectedPlanId('');
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const cleanCpf = cpf.replace(/\D/g, '');
    const trimmedEmail = email.trim();

    if (!trimmedName || !cleanCpf || !trimmedEmail || !password) {
      toast.warn('Preencha todos os campos obrigatórios.');
      return;
    }

    if (cleanCpf.length !== 11) {
      toast.warn('O CPF deve conter 11 dígitos.');
      return;
    }

    if (password.length < 6) {
      toast.warn('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      toast.warn('As senhas devem ser iguais.');
      return;
    }

    if (!selectedPlanId) {
      toast.warn('Selecione um plano para continuar.');
      return;
    }

    try {
      setIsSubmitting(true);

      const userResponse = await api.post(
        '/users',
        {
          cpf: cleanCpf,
          name: trimmedName,
          email: trimmedEmail,
          password,
          confirmPassword,
        },
        {
          validateStatus: () => true,
        },
      );

      if (userResponse.status === 409) {
        toast.error('E-mail ou CPF já cadastrado.');
        return;
      }

      if (userResponse.status !== 200 && userResponse.status !== 201) {
        toast.error('Não foi possível cadastrar o aluno. Verifique os dados.');
        return;
      }

      const userId = userResponse.data?.id ?? userResponse.data?.user?.id;

      if (!userId) {
        toast.error('Não foi possível concluir o cadastro do aluno.');
        return;
      }

      const enrollmentResponse = await api.post(
        '/enrollments',
        {
          user_id: userId,
          plan_id: selectedPlanId,
        },
        {
          validateStatus: () => true,
        },
      );

      if (
        enrollmentResponse.status === 200 ||
        enrollmentResponse.status === 201
      ) {
        await fetchEnrollments?.();
        onSuccess?.();
        toast.success('Matrícula realizada com sucesso!');
        handleClose();
      } else {
        toast.error('Aluno cadastrado, mas não foi possível vincular o plano.');
      }
    } catch {
      toast.error('Erro de conexão com o servidor. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ModalForm
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-enrollment-title"
      onClick={(e) => e.stopPropagation()}
      onSubmit={handleSubmit}
      noValidate
    >
      <Title>
        <h2 id="new-enrollment-title">Nova Matrícula</h2>
        <button
          type="button"
          aria-label="Fechar modal"
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
        >
          ×
        </button>
      </Title>

      <FieldGroup>
        <label htmlFor="new-student-name">Nome Completo</label>
        <Inputs
          id="new-student-name"
          type="text"
          placeholder="Ex: João Silva"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="new-student-cpf">CPF</label>
        <Inputs
          id="new-student-cpf"
          type="text"
          inputMode="numeric"
          maxLength={14}
          placeholder="000.000.000-00"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="new-student-email">E-mail</label>
        <Inputs
          id="new-student-email"
          type="email"
          placeholder="aluno@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </FieldGroup>

      <PasswordGrid>
        <FieldGroup>
          <label htmlFor="new-student-password">Senha Inicial</label>
          <Inputs
            id="new-student-password"
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FieldGroup>

        <FieldGroup>
          <label htmlFor="new-student-confirm-password">Confirmar Senha</label>
          <Inputs
            id="new-student-confirm-password"
            type="password"
            placeholder="Repita a senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </FieldGroup>
      </PasswordGrid>

      <ContainerPlans>
        <span className="plans-label">Selecione o Plano</span>
        <PlansGrid role="radiogroup" aria-label="Planos disponíveis">
          {plans.map((plan) => {
            const isSelected = String(plan.id) === String(selectedPlanId);

            return (
              <PlanOptionCard
                key={plan.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                $isSelected={isSelected}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                <PlanInfo>
                  <CardPlanHeader>
                    <strong>{plan.name}</strong>
                  </CardPlanHeader>
                  <small>{plan.duration_days} dias de acesso</small>
                </PlanInfo>
                <span className="plan-price">{valueFormatter(plan.value)}</span>
              </PlanOptionCard>
            );
          })}
        </PlansGrid>
      </ContainerPlans>

      <ContainerSaveButton>
        <button type="button" onClick={handleClose} className="cancel-button">
          Cancelar
        </button>
        <button type="submit" disabled={isSubmitting} className="save-button">
          {isSubmitting ? 'Matriculando...' : 'Criar Matrícula'}
        </button>
      </ContainerSaveButton>
    </ModalForm>
  );
}
