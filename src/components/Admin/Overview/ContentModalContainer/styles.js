import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export const ContentContainer = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 500px;
  height: 520px;
  background-color: var(--background-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 15px;
  padding: 22px;

  h3 {
    font-size: var(--title-h3-style-font-size);
    font-weight: var(--title-h3-style-font-weigth);
  }

  p {
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: var(--paragraph-sm-style-font-weigth);
    color: var(--primary-text-color);
  }
`;

export const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  button {
    width: 34px;
    color: var(--tertiary-text-color);
    font-weight: 400;
    font-size: 22px;
    border: none;
    background-color: transparent;
  }
`;

export const ContainerDate = styled.div`
  margin-top: 30px;
`;

export const ContainerInputDate = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 45px;
  position: relative;
  margin-top: 10px;
`;

export const CalendarIcon = styled(FontAwesomeIcon)`
  position: absolute;
  pointer-events: none;
  left: 10px;
  font-size: 20px;
  z-index: 2;

  path {
    color: var(--tertiary-text-color);
  }
`;

export const InputDate = styled.input`
  width: 100%;
  height: 100%;
  padding-left: 37px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  position: relative;

  &::placeholder {
    color: var(--primary-text-color);
    font-size: var(--paragraph-h3-style-font-size);
  }

  &::-webkit-calendar-picker-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }
`;

export const ContainerDescription = styled.div`
  margin-top: 30px;
`;

export const InputDescription = styled.input`
  width: 100%;
  height: 45px;
  padding: 10px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  margin-top: 10px;

  &::placeholder {
    color: var(--tertiary-text-color);
    font-size: var(--paragraph-h3-style-font-size);
  }
`;

export const ContainerButton = styled.div`
  display: flex;
  align-items: center;
  margin-top: 30px;
  gap: 6px;
`;

export const ContainerToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 40px;
  height: 20px;

  & input:checked + span {
    background-color: var(--secondary-color);
  }

  & input:checked + span:before {
    transform: translateX(16px);
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #bbb;
    transition: 0.3s;
    border-radius: 34px;

    &:before {
      position: absolute;
      content: '';
      height: 14px;
      width: 14px;
      left: 4px;
      bottom: 3px;
      background-color: white;
      transition: 0.3s;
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
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
  gap: 15px;
  width: 100%;
  height: 70px;

  .container-hours {
    width: 50%;
    height: 100%;
  }

  .input-hours {
    width: 100%;
    height: 45px;
    background-color: var(--background-cards-color);
    border: 2px solid var(--border-cards-color);
    border-radius: 10px;

    &::placeholder {
      color: var(--primary-text-color);
      font-size: var(--paragraph-h3-style-font-size);
    }
  }
`;

export const ContainerOpenHour = styled.div`
  position: relative;
`;

export const ContainerClockIconOpen = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ClockIcon = styled(FontAwesomeIcon)`
  position: absolute;
  pointer-events: none;
  left: 10px;
  font-size: 20px;
  z-index: 2;

  path {
    color: var(--tertiary-text-color);
  }
`;

export const InputOpenHour = styled.input`
  padding-left: 37px;
  position: relative;

  &::-webkit-calendar-picker-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }
`;

export const ContainerCloseHour = styled.div``;

export const ContainerClockIconClose = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const InputCloseHour = styled.input`
  padding-left: 37px;
  position: relative;

  &::-webkit-calendar-picker-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }
`;

export const ContainerSaveButton = styled.div`
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  button {
    width: 115px;
    height: 35px;
    border: none;
    border-radius: 10px;
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: var(--title-h3-style-font-weigth);
  }

  .save-button {
    background-color: var(--secondary-color);
    color: var(--secondary-text-color);
  }

  .cancel-button {
    background-color: transparent;
    color: var(--tertiary-text-color);
  }
`;
