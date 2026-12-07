import { faCalendar, faClock } from '@fortawesome/free-regular-svg-icons';
import {
  ContentContainer,
  Title,
  ContainerButton,
  ContainerCloseHour,
  ContainerDate,
  InputDate,
  ContainerInputDate,
  CalendarIcon,
  ContainerDescription,
  ContainerHour,
  ContainerOpenHour,
  ContainerSaveButton,
  InputCloseHour,
  InputDescription,
  InputOpenHour,
  ContainerToggleSwitch,
  ToggleSwitch,
  ClockIcon,
  ContainerClockIconOpen,
  ContainerClockIconClose,
} from './styles';
import { useState } from 'react';
import { api } from '../../../../services/api';
import { toast } from 'react-toastify';

export function ContentModalDate({ onClose }) {
  const [date, setDate] = useState('');
  const [openTime, setOpenTime] = useState('');
  const [closeTime, setCloseTime] = useState('');
  const [description, setDescription] = useState('');
  const [isClosed, setIsClosed] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const dateNextYear = new Date();
  dateNextYear.setFullYear(dateNextYear.getFullYear() + 1);
  const max = dateNextYear.toISOString().split('T')[0];

  const handleSave = async () => {
    if (!isClosed && (!date || !openTime || !closeTime)) {
      toast.warn('Por favor, preencha todos os campos que estão faltando.');
      return;
    }

    if (!isClosed && openTime >= closeTime) {
      toast.error(
        'O horário de abertura não pode ser depois do horário de fechamento.',
      );
      return;
    }

    try {
      await api.post('/special_hours', {
        date,
        description,
        is_closed: isClosed,
        open_time: isClosed ? null : openTime,
        close_time: isClosed ? null : closeTime,
      });

      toast.success('Horário especial cadastrado com sucesso!');
      onClose();
    } catch (error) {
      toast.error('Falha no sistema. Tente novamente!');
    }
  };

  return (
    <ContentContainer onClick={(e) => e.stopPropagation()}>
      <Title>
        <h3>Configurar Horário Especial</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          x
        </button>
      </Title>
      <ContainerDate>
        <p>Selecione a Data</p>
        <ContainerInputDate>
          <CalendarIcon icon={faCalendar} />
          <InputDate
            type="date"
            min={today}
            max={max}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </ContainerInputDate>
      </ContainerDate>
      <ContainerDescription>
        <p>Motivo / Descrição</p>
        <InputDescription
          type="text"
          placeholder="Feriado - Proclamação da República"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </ContainerDescription>
      <ContainerButton>
        <ContainerToggleSwitch>
          <ToggleSwitch
            type="checkbox"
            checked={isClosed}
            onChange={(e) => setIsClosed(e.target.checked)}
          />
          <span className="slider"></span>
        </ContainerToggleSwitch>
        <p>Fechado o dia todo?</p>
      </ContainerButton>
      <ContainerHour>
        <ContainerOpenHour className="container-hours">
          <p>Horário de Abertura</p>
          <ContainerClockIconOpen>
            <ClockIcon icon={faClock} />
            <InputOpenHour
              className="input-hours"
              placeholder="08:00"
              type="time"
              value={openTime}
              onChange={(e) => setOpenTime(e.target.value)}
              disabled={isClosed}
            />
          </ContainerClockIconOpen>
        </ContainerOpenHour>
        <ContainerCloseHour className="container-hours">
          <p>Horário de Fechamento</p>
          <ContainerClockIconClose>
            <ClockIcon icon={faClock} />
            <InputCloseHour
              className="input-hours"
              placeholder="14:00"
              type="time"
              value={closeTime}
              onChange={(e) => setCloseTime(e.target.value)}
              disabled={isClosed}
            />
          </ContainerClockIconClose>
        </ContainerCloseHour>
      </ContainerHour>
      <ContainerSaveButton>
        <button className="cancel-button">Cancelar</button>
        <button className="save-button" onClick={handleSave}>
          Salvar Horário
        </button>
      </ContainerSaveButton>
    </ContentContainer>
  );
}
