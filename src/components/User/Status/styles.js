import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled, { css } from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const StatusContainer = styled.section`
  width: 100%;
  background-color: var(--background-cards-color);
  padding: 24px;
  border-radius: 16px;
  border: 2px solid var(--border-cards-color);

  @media ${device.mobile} {
    padding: 18px;
  }
`;

export const ContentStatusContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;

  .status {
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 700;
  }

  .operation {
    font-size: 1rem;
    margin-top: 8px;
    color: var(--muted-text-color);
  }
`;

const statusStyles = {
  vazia: {
    background: 'var(--status-empty-bg)',
    border: '1px solid var(--status-empty-border)',
    icon: 'var(--status-empty-icon)',
  },
  moderada: {
    background: 'var(--status-moderate-bg)',
    border: '1px solid var(--status-moderate-border)',
    icon: 'var(--status-moderate-icon)',
  },
  cheia: {
    background: 'var(--status-full-bg)',
    border: '1px solid var(--status-full-border)',
    icon: 'var(--status-full-icon)',
  },
};

export const StatusAcademia = styled.div`
  width: 100%;
  min-height: 98px;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;

  ${({ $status }) => {
    const current = statusStyles[$status] || statusStyles.vazia;
    return css`
      background-color: ${current.background};
      border: ${current.border};
    `;
  }}

  .status-title {
    font-size: clamp(1.25rem, 2vw, 1.65rem);
    font-weight: 700;
    color: var(--primary-text-color);
  }

  .status-paragraph {
    font-size: 0.95rem;
    line-height: 1.4;
    color: var(--primary-text-color);
  }
`;

export const ContentStatusAcademia = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const StatusPointIcon = styled(FontAwesomeIcon)`
  font-size: 1.15rem;
  flex-shrink: 0;

  ${({ $status }) => {
    const current = statusStyles[$status] || statusStyles.vazia;
    return css`
      color: ${current.icon};
    `;
  }}
`;

export const TimeStatus = styled.div`
  .time-status {
    font-size: 0.9rem;
    color: var(--tertiary-text-color);
  }
`;
