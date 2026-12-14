import styled from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const Card = styled.div`
  width: 100%;
  min-height: 104px;
  border-radius: 15px;
  padding: 16px 20px;
  background-color: ${({ $selected }) =>
    $selected
      ? 'var(--rgba-secondary-color)'
      : 'var(--background-cards-color)'};
  border: 2px solid
    ${({ $selected }) =>
      $selected ? 'var(--secondary-color)' : 'var(--border-cards-color)'};
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  text-align: left;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    border-color: ${({ $selected }) =>
      $selected
        ? 'var(--secondary-color)'
        : 'var(--border-hover-unselected-color)'};
  }

  @media ${device.mobile} {
    padding: 14px 16px;
    min-height: 92px;
  }
`;

export const PlanHeader = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const PlanTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-text-color);
  text-transform: capitalize;
`;

export const PlanPrice = styled.span`
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--secondary-color);
  white-space: nowrap;
`;

export const PlanDescription = styled.p`
  font-size: 0.9rem;
  font-weight: 400;
  line-height: 1.4;
  color: var(--muted-text-color);
`;
