import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { device } from '../../../../styles/breakpoints';

export const ModalCard = styled.form`
  width: 100%;
  max-width: 500px;
  max-height: 90dvh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background-color: var(--background-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 16px;
  padding: 24px;

  @media ${device.mobile} {
    padding: 18px;
    gap: 16px;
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

export const ContainerInputDate = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  height: 45px;
  position: relative;
`;

export const CalendarIcon = styled(FontAwesomeIcon)`
  position: absolute;
  pointer-events: none;
  left: 12px;
  font-size: 1.1rem;
  z-index: 2;
  color: var(--tertiary-text-color);
`;

export const InputDate = styled.input`
  width: 100%;
  height: 100%;
  padding: 0 12px 0 38px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  font-size: 0.95rem;

  &:focus {
    border-color: var(--secondary-color);
  }

  &::-webkit-calendar-picker-indicator {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }
`;

export const InputDescription = styled.input`
  width: 100%;
  height: 45px;
  padding: 0 12px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  font-size: 0.95rem;

  &::placeholder {
    color: var(--tertiary-text-color);
  }

  &:focus {
    border-color: var(--secondary-color);
  }
`;

export const ContainerButton = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  label {
    font-size: var(--paragraph-sm-style-font-size);
    color: var(--primary-text-color);
    cursor: pointer;
  }
`;

export const ContainerToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 42px;
  height: 22px;
  flex-shrink: 0;

  input:checked + .slider {
    background-color: var(--secondary-color);
  }

  input:checked + .slider:before {
    transform: translateX(19px);
    background-color: var(--secondary-text-color);
  }

  .slider {
    position: absolute;
    cursor: pointer;
    inset: 0;
    background-color: var(--border-hover-unselected-color);
    transition: 0.25s;
    border-radius: 34px;

    &:before {
      position: absolute;
      content: '';
      height: 16px;
      width: 16px;
      left: 3px;
      bottom: 3px;
      background-color: var(--primary-text-color);
      transition: 0.25s;
      border-radius: 50%;
    }
  }
`;

export const ToggleSwitch = styled.input`
  opacity: 0;
  width: 0;
  height: 0;
`;

export const ContainerHour = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  width: 100%;

  @media ${device.mobile} {
    grid-template-columns: 1fr;
  }
`;

export const HourColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: 500;
    color: var(--primary-text-color);
  }
`;

export const ContainerClockIcon = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 45px;
`;

export const ClockIcon = styled(FontAwesomeIcon)`
  position: absolute;
  pointer-events: none;
  left: 12px;
  font-size: 1.1rem;
  z-index: 2;
  color: var(--tertiary-text-color);
`;

export const InputHour = styled.input`
  width: 100%;
  height: 100%;
  padding: 0 12px 0 38px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  font-size: 0.95rem;
  position: relative;

  &:focus {
    border-color: var(--secondary-color);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  &::-webkit-calendar-picker-indicator {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }
`;

export const ContainerSaveButton = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 6px;

  button {
    min-width: 120px;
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
