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
  Inputs,
  InputDescription,
  ContainerSaveButton,
} from './styles';

export function ModalNewPlan({ isOpen, onClose }) {
  const { createPlan } = usePlans();
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [duration_days, setDuration_days] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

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
      const success = await createPlan({
        name,
        value: parseCurrencyToNumber(value),
        duration_days: Number(duration_days),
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
      aria-labelledby="new-plan-modal-title"
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
    >
      <Title>
        <h2 id="new-plan-modal-title">Criar novo Plano</h2>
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
        <label htmlFor="new-plan-name">Nome do Plano</label>
        <Inputs
          id="new-plan-name"
          type="text"
          placeholder="Trimestral"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="new-plan-duration">Duração do Plano (Dias)</label>
        <Inputs
          id="new-plan-duration"
          type="number"
          placeholder="90"
          value={duration_days}
          onChange={(e) => setDuration_days(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="new-plan-value">Valor do Plano (R$)</label>
        <Inputs
          id="new-plan-value"
          type="text"
          inputMode="numeric"
          placeholder="0,00"
          value={value}
          onChange={(e) => setValue(formatCurrencyInput(e.target.value))}
        />
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="new-plan-description">
          Descrição do Plano (opcional)
        </label>
        <InputDescription
          id="new-plan-description"
          placeholder="Ex: Acesso livre a todas as áreas da academia."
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
