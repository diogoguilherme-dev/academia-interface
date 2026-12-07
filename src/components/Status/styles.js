import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled, { css } from 'styled-components';

export const StatusContainer = styled.section`
  width: 49%;
  background-color: var(--background-cards-color);
  padding: 18px;
  border-radius: 12px;
  border: 3px solid var(--border-cards-color);
`;

export const ContentStatusContainer = styled.div`
  display: flex;
  flex-direction: column;

  .status {
    font-size: 2rem;
  }
  .operation {
    font-size: 1.1rem;
    margin: 14px 0;
  }
`;

const statusStyles = {
  vazia: {
    background: 'rgba(34, 197, 94, 0.15)',
    color: '#fff',
    border: '1px solid rgba(34, 197, 94, 0.3)',
    background_icon: 'rgba(34, 197, 94, 0.3)',
  },
  moderada: {
    background: 'rgba(234, 179, 8, 0.15)',
    color: '#fff',
    border: '1px solid rgba(234, 179, 8, 0.3)',
    background_icon: 'rgba(234, 179, 8, 0.3)',
  },
  cheia: {
    background: 'rgba(239, 68, 68, 0.15)',
    color: '#fff',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    background_icon: 'rgba(239, 68, 68, 0.3)',
  },
};

export const StatusAcademia = styled.section`
  width: 100%;
  height: 100px;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  ${({ $status }) => {
    const current = statusStyles[$status] || statusStyles.vazia;

    return css`
      background-color: ${current.background};
      border: ${current.border};

      .status-text {
        color: ${current.color};
      }
    `;
  }}

  .status-title {
    font-size: 2rem;
    font-weight: 700;
  }
`;

export const ContentStatusAcademia = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

export const TimeStatus = styled.div`
  .time-status {
    font-size: 1rem;
    margin-top: 10px;
    color: var(--tertiary-text-color);
  }
`;

export const StatusPointIcon = styled(FontAwesomeIcon)`
  font-size: 22px;
  margin-right: 12px;

  ${({ $status }) => {
    const current = statusStyles[$status] || statusStyles.vazia;

    return css`
      path {
        fill: ${current.background_icon};
      }
    `;
  }}
`;
