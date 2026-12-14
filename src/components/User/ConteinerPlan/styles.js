import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
`;

export const PlanOptionButton = styled.button`
  width: 100%;
  background: transparent;
  border: none;
  padding: 0;
  border-radius: 15px;

  &:focus-visible {
    outline: 2px solid var(--secondary-color);
    outline-offset: 2px;
  }
`;
