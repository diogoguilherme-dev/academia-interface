import { faCircle } from '@fortawesome/free-solid-svg-icons';

import {
  ContentStatusContainer,
  StatusAcademia,
  StatusContainer,
  ContentStatusAcademia,
  TimeStatus,
  StatusPointIcon,
} from './styles';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { TimeToNow } from '../../utils/TimeToNow';

export function Status() {
  const [status, setStatus] = useState();
  const [time, setTime] = useState();

  useEffect(() => {
    const loadStatus = async () => {
      const { data } = await api.get('/gym_status');
      setTime(data.updatedAt);
      setStatus(data.status);
    };

    const loadOperatingHours = async () => {
      const { data } = await api.get('/business_hours');
      console.log(data);
    };

    loadStatus();
    loadOperatingHours();
  }, []);

  return (
    <StatusContainer>
      <ContentStatusContainer>
        <h2 className="status">Status da Academia</h2>
        <p className="operation">Funcionamento hoje: 06:00h às 22:00h</p>
        <StatusAcademia $status={status}>
          <ContentStatusAcademia>
            <StatusPointIcon icon={faCircle} $status={status} />
            <h2 className="status-title status-text">Academia {status}</h2>
          </ContentStatusAcademia>
          {status === 'vazia' && (
            <p className="status-paragraph status-text">
              O melhor horário para treinar com tranquilidade.
            </p>
          )}
          {status === 'moderada' && (
            <p className="status-paragraph status-text">
              O melhor horário para treinar com tranquilidade.
            </p>
          )}
          {status === 'cheia' && (
            <p className="status-paragraph status-text">
              O melhor horário para treinar com tranquilidade.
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
