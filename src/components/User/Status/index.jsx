import { useEffect, useState } from 'react';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { api } from '../../../services/api';
import { TimeToNow } from '../../../utils/TimeToNow';
import {
  StatusContainer,
  ContentStatusContainer,
  StatusAcademia,
  ContentStatusAcademia,
  StatusPointIcon,
  TimeStatus,
} from './styles';

const statusDescriptions = {
  vazia: 'O melhor horário para treinar com tranquilidade.',
  moderada: 'Movimento equilibrado. Aparelhos disponíveis com pouca espera.',
  cheia: 'Horário de pico. Pode haver revezamento nos aparelhos.',
};

export function Status() {
  const [status, setStatus] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    const loadStatus = async () => {
      const { data } = await api.get('/gym_status');
      setTime(data.updatedAt);
      setStatus(data.status);
    };

    loadStatus();
  }, []);

  return (
    <StatusContainer aria-labelledby="gym-status-title">
      <ContentStatusContainer>
        <div>
          <h2 id="gym-status-title" className="status">
            Status da Academia
          </h2>
          <p className="operation">Funcionamento hoje: 06:00h às 22:00h</p>
        </div>

        <StatusAcademia $status={status} role="status">
          <ContentStatusAcademia>
            <StatusPointIcon
              icon={faCircle}
              $status={status}
              aria-hidden="true"
            />
            <h3 className="status-title">
              Academia {status || 'carregando...'}
            </h3>
          </ContentStatusAcademia>

          {status && (
            <p className="status-paragraph">
              {statusDescriptions[status] || statusDescriptions.vazia}
            </p>
          )}
        </StatusAcademia>

        <TimeStatus>
          {time && <p className="time-status">Atualizado {TimeToNow(time)}</p>}
        </TimeStatus>
      </ContentStatusContainer>
    </StatusContainer>
  );
}
