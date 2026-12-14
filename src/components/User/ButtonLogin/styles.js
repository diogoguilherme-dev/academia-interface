import styled from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const LoginButton = styled.button`
  width: 100%;
  min-height: 54px;
  padding: 12px 24px;
  border-radius: 30px;
  background-color: var(--secondary-color);
  border: 2px solid transparent;
  color: var(--secondary-text-color);
  font-size: 1rem;
  font-weight: 700;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.1s ease;

  &:hover:not(:disabled) {
    background-color: var(--hover-active-button-background-color);
    border: var(--hover-active-button-border);
  }

  &:active:not(:disabled) {
    background-color: var(--pressed-button-background-color);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media ${device.mobile} {
    min-height: 48px;
    font-size: 0.95rem;
  }
`;
