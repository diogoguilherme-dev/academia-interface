import { useState } from 'react';
import { usePlans } from '../../../../hooks/PlanContext';
import {
  formatCurrencyInput,
  parseCurrencyToNumber,
} from '../../../../utils/currencyFormatter';
import {
  ModalForm,
  Title,
  FieldGroup,
  MoneyInputWrapper,
  Inputs,
  InputDescription,
  ContainerSaveButton,
} from './styles';

export function ModalUpdatePlan({ isOpen, onClose, plan }) {
  const { updatePlan } = usePlans();
  const [name, setName] = useState(plan?.name || '');
  const [value, setValue] = useState(
    plan?.value != null
      ? formatCurrencyInput(String(Math.round(Number(plan.value) * 100)))
      : '',
  );
  const [description, setDescription] = useState(plan?.description || '');
  const [duration_days, setDuration_days] = useState(plan?.duration_days || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !plan) return null;

  function handleClose() {
    setName('');
    setValue('');
    setDuration_days('');
    setDescription('');
    onClose();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      const success = await updatePlan(plan.id, {
        name: name.trim() || undefined,
        value: value ? parseCurrencyToNumber(value) : undefined,
        duration_days: duration_days ? Number(duration_days) : undefined,
        description: description.trim() || null,
      });

      if (success) {
        handleClose();
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ModalForm
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-plan-modal-title"
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
    >
      <Title>
        <h2 id="update-plan-modal-title">Atualizar Plano: {plan.name}</h2>
        <button
          type="button"
          aria-label="Fechar modal"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          ×
        </button>
      </Title>

      <FieldGroup>
        <label htmlFor="edit-plan-name">Nome do Plano</label>
        <Inputs
          id="edit-plan-name"
          type="text"
          value={name}
          placeholder="Trimestral"
          onChange={(e) => setName(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="edit-plan-duration">Duração do Plano (Dias)</label>
        <Inputs
          id="edit-plan-duration"
          type="number"
          value={duration_days}
          placeholder="90"
          onChange={(e) => setDuration_days(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="edit-plan-value">Valor do Plano (R$)</label>
        <MoneyInputWrapper>
          <span>R$</span>
          <input
            id="edit-plan-value"
            type="text"
            inputMode="numeric"
            value={value}
            placeholder="0,00"
            onChange={(e) => setValue(formatCurrencyInput(e.target.value))}
          />
        </MoneyInputWrapper>
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="edit-plan-description">
          Descrição do Plano (opcional)
        </label>
        <InputDescription
          id="edit-plan-description"
          placeholder="Ex: Acesso livre por toda a área de alunos da Academia."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </FieldGroup>

      <ContainerSaveButton>
        <button type="button" onClick={handleClose} className="cancel-button">
          Cancelar
        </button>
        <button type="submit" disabled={isSubmitting} className="save-button">
          {isSubmitting ? 'Salvando...' : 'Salvar Plano'}
        </button>
      </ContainerSaveButton>
    </ModalForm>
  );
}
