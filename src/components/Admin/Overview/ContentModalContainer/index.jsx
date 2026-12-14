import { useState } from 'react';
import { faCalendar, faClock } from '@fortawesome/free-regular-svg-icons';
import { toast } from 'react-toastify';
import { api } from '../../../../services/api';
import {
  ModalCard,
  Title,
  FieldGroup,
  ContainerInputDate,
  CalendarIcon,
  InputDate,
  InputDescription,
  ContainerButton,
  ContainerToggleSwitch,
  ToggleSwitch,
  ContainerHour,
  HourColumn,
  ContainerClockIcon,
  ClockIcon,
  InputHour,
  ContainerSaveButton,
} from './styles';

export function ContentModalDate({ onClose }) {
  const [date, setDate] = useState('');
  const [openTime, setOpenTime] = useState('');
  const [closeTime, setCloseTime] = useState('');
  const [description, setDescription] = useState('');
  const [isClosed, setIsClosed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const dateNextYear = new Date();
  dateNextYear.setFullYear(dateNextYear.getFullYear() + 1);
  const max = dateNextYear.toISOString().split('T')[0];

  const handleSave = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!date || (!isClosed && (!openTime || !closeTime))) {
      toast.warn('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (!isClosed && openTime >= closeTime) {
      toast.error(
        'O horário de abertura não pode ser depois do horário de fechamento.',
      );
      return;
    }

    try {
      setIsSubmitting(true);
      await api.post('/special_hours', {
        date,
        description,
        is_closed: isClosed,
        open_time: isClosed ? null : openTime,
        close_time: isClosed ? null : closeTime,
      });
      toast.success('Horário especial cadastrado com sucesso!');
      onClose();
    } catch {
      toast.error('Falha no sistema. Tente novamente!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ModalCard
      role="dialog"
      aria-modal="true"
      aria-labelledby="special-hours-modal-title"
      onSubmit={handleSave}
      onClick={(e) => e.stopPropagation()}
    >
      <Title>
        <h2 id="special-hours-modal-title">Configurar Horário Especial</h2>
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
        <label htmlFor="special-date">Selecione a Data</label>
        <ContainerInputDate>
          <CalendarIcon icon={faCalendar} aria-hidden="true" />
          <InputDate
            id="special-date"
            type="date"
            min={today}
            max={max}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </ContainerInputDate>
      </FieldGroup>

      <FieldGroup>
        <label htmlFor="special-description">Motivo / Descrição</label>
        <InputDescription
          id="special-description"
          type="text"
          placeholder="Feriado - Proclamação da República"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </FieldGroup>

      <ContainerButton>
        <ContainerToggleSwitch>
          <ToggleSwitch
            id="special-closed"
            type="checkbox"
            checked={isClosed}
            onChange={(e) => setIsClosed(e.target.checked)}
          />
          <span className="slider" />
        </ContainerToggleSwitch>
        <label htmlFor="special-closed">Fechado o dia todo?</label>
      </ContainerButton>

      <ContainerHour>
        <HourColumn>
          <label htmlFor="special-open-time">Horário de Abertura</label>
          <ContainerClockIcon>
            <ClockIcon icon={faClock} aria-hidden="true" />
            <InputHour
              id="special-open-time"
              type="time"
              value={openTime}
              onChange={(e) => setOpenTime(e.target.value)}
              disabled={isClosed}
            />
          </ContainerClockIcon>
        </HourColumn>

        <HourColumn>
          <label htmlFor="special-close-time">Horário de Fechamento</label>
          <ContainerClockIcon>
            <ClockIcon icon={faClock} aria-hidden="true" />
            <InputHour
              id="special-close-time"
              type="time"
              value={closeTime}
              onChange={(e) => setCloseTime(e.target.value)}
              disabled={isClosed}
            />
          </ContainerClockIcon>
        </HourColumn>
      </ContainerHour>

      <ContainerSaveButton>
        <button type="button" className="cancel-button" onClick={onClose}>
          Cancelar
        </button>
        <button type="submit" className="save-button" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : 'Salvar Horário'}
        </button>
      </ContainerSaveButton>
    </ModalCard>
  );
}
