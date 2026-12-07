import {
  Container,
  Title,
  ContainerDescription,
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
    <Container
      as="form"
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
    >
      <Title>
        <h3>Criar novo Plano</h3>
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
          placeholder="Trimestral"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </ContainerDescription>
      <ContainerDescription>
        <p>Duração do Plano (Dias)</p>
        <Inputs
          type="number"
          placeholder="90"
          value={duration_days}
          onChange={(e) => setDuration_days(e.target.value)}
        />
      </ContainerDescription>
      <ContainerDescription>
        <p>Valor do Plano (R$)</p>
        <Inputs
          type="text"
          inputMode="numeric"
          placeholder="0,00"
          value={value}
          onChange={(e) => setValue(formatCurrencyInput(e.target.value))}
        />
      </ContainerDescription>
      <ContainerDescription>
        <p>Descrição do Plano (opcional)</p>
        <InputDescription
          placeholder="ex: Acesso livre a todas as áreas da academia."
          id="input-description"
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
