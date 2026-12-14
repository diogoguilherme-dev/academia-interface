import styled from 'styled-components';
import { device } from '../../../../styles/breakpoints';

export const ModalForm = styled.form`
  width: 100%;
  max-width: 500px;
  max-height: 90dvh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: var(--background-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 16px;
  padding: 24px;

  @media ${device.mobile} {
    padding: 18px;
    gap: 14px;
  }
`;

export const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  h2 {
    font-size: var(--title-h3-style-font-size);
    font-weight: var(--title-h3-style-font-weight);
  }

  button {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    color: var(--tertiary-text-color);
    font-size: 1.5rem;
    line-height: 1;
    border: none;
    background-color: transparent;
    border-radius: 8px;

    &:hover {
      color: var(--primary-text-color);
      background-color: var(--background-cards-color);
    }
  }
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: 500;
    color: var(--primary-text-color);
  }
`;

export const PasswordGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media ${device.mobile} {
    grid-template-columns: 1fr;
  }
`;

export const Inputs = styled.input`
  width: 100%;
  height: 45px;
  padding: 0 12px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  font-size: 0.95rem;
  color: var(--primary-text-color);

  &::placeholder {
    color: var(--tertiary-text-color);
  }

  &:focus {
    border-color: var(--secondary-color);
  }

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus {
    -webkit-text-fill-color: var(--primary-text-color);
    -webkit-box-shadow: 0 0 0 1000px var(--background-cards-color) inset;
    transition: background-color 5000s ease-in-out 0s;
  }
`;

export const ContainerPlans = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .plans-label {
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: 500;
    color: var(--primary-text-color);
  }
`;

export const PlansGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 200px;
  overflow-y: auto;
  padding-right: 4px;
`;

export const PlanOptionCard = styled.button`
  width: 100%;
  min-height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background-color: ${({ $isSelected }) =>
    $isSelected
      ? 'var(--rgba-secondary-color)'
      : 'var(--background-cards-color)'};
  border: 1.5px solid
    ${({ $isSelected }) =>
      $isSelected ? 'var(--secondary-color)' : 'var(--border-cards-color)'};
  color: var(--primary-text-color);
  text-align: left;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ $isSelected }) =>
      $isSelected
        ? 'var(--rgba-hover-color)'
        : 'var(--border-hover-unselected-color)'};
  }

  .plan-price {
    font-size: 0.95rem;
    font-weight: 700;
    white-space: nowrap;
    color: ${({ $isSelected }) =>
      $isSelected ? 'var(--rgba-hover-color)' : 'var(--primary-text-color)'};
  }
`;

export const PlanInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  small {
    color: var(--muted-text-color);
    font-size: 0.8rem;
  }
`;

export const CardPlanHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  strong {
    font-size: 0.95rem;
    text-transform: capitalize;
  }
`;

export const ContainerSaveButton = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 4px;

  button {
    min-width: 130px;
    height: 40px;
    padding: 0 16px;
    border: none;
    border-radius: 10px;
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: 700;
    transition: all 0.2s ease;
  }

  .save-button {
    background-color: var(--secondary-color);
    color: var(--secondary-text-color);

    &:hover:not(:disabled) {
      background-color: var(--hover-active-button-background-color);
      border: var(--hover-active-button-border);
    }

    &:active:not(:disabled) {
      background-color: var(--active-buttons-background-color);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .cancel-button {
    background-color: transparent;
    color: var(--tertiary-text-color);

    &:hover {
      color: var(--primary-text-color);
    }
  }

  @media ${device.mobile} {
    flex-direction: column-reverse;

    button {
      width: 100%;
    }
  }
`;
