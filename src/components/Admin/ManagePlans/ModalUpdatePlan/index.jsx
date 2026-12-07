import {
  Container,
  Title,
  ContainerDescription,
  MoneyInputWrapper,
  Inputs,
  InputDescription,
  ContainerSaveButton,
} from './styles';
import { useState } from 'react';
import { usePlans } from '../../../../hooks/PlanContext';

import {
  formatCurrencyInput,
  parseCurrencyToNumber,
} from '../../../../utils/currencyFormatter';

export function ModalUpdatePlan({ isOpen, onClose, plan }) {
  const { updatePlan } = usePlans();

  const [name, setName] = useState(plan?.name || '');
  const [value, setValue] = useState(
    formatCurrencyInput(String(Math.round(plan?.value * 100))) || '',
  );
  const [description, setDescription] = useState(plan?.description || '');
  const [duration_days, setDuration_days] = useState(plan.duration_days || '');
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
    <Container
      as="form"
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
    >
      <Title>
        <h3>Atualizar Plano: {plan.name}</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          x
        </button>
      </Title>

      <ContainerDescription>
        <p>Nome do Plano</p>
        <Inputs
          type="text"
          value={name}
          placeholder="Trimestral"
          onChange={(e) => setName(e.target.value)}
        />
      </ContainerDescription>
      <ContainerDescription>
        <p>Duração do Plano (Dias)</p>
        <Inputs
          type="number"
          value={duration_days}
          placeholder="90"
          onChange={(e) => setDuration_days(e.target.value)}
        />
      </ContainerDescription>
      <ContainerDescription>
        <p>Valor do Plano (R$)</p>
        <MoneyInputWrapper>
          <span>R$</span>
          <Inputs
            type="text"
            inputMode="numeric"
            value={value}
            placeholder="210"
            onChange={(e) => setValue(formatCurrencyInput(e.target.value))}
          />
        </MoneyInputWrapper>
      </ContainerDescription>
      <ContainerDescription>
        <p>Descrição do Plano (opcional)</p>
        <InputDescription
          placeholder="Ex: Acesso livre por toda a área de alunos da Academia."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </ContainerDescription>

      <ContainerSaveButton>
        <button type="button" onClick={handleClose} className="cancel-button">
          Cancelar
        </button>
        <button type="submit" disabled={isSubmitting} className="save-button">
          {isSubmitting ? 'Salvando...' : 'Salvar Plano'}
        </button>
      </ContainerSaveButton>
    </Container>
  );
}
