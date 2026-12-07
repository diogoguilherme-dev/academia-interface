import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 510px;
  height: 600px;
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

export const ContainerInputDate = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 45px;
  position: relative;
  margin-top: 10px;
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

  #input-description {
    height: 85px;
    text-align: left;
  }
`;

export const MoneyInputWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  /* Mesma altura dos seus outros Inputs */
  padding: 0 14px;
  border-radius: 8px;
  background-color: #18181b; /* Mesma cor de fundo dos seus Inputs */
  border: 1px solid #27272a;
  transition: border-color 0.2s;

  span {
    color: var(--tertiary-text-color);
    font-weight: 500;
    user-select: none; /* Impede que o usuário selecione/arraste o "R$" sem querer */
  }

  input {
    flex: 1;
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    color: #ffffff;
    font-size: 14px;

    &::placeholder {
      color: #71717a;
    }
  }
`;

export const Inputs = styled.input`
  width: 100%;
  height: 45px;
  padding: 10px 12px 14px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  margin-top: 5px;
  font-size: var(--paragraph-sm-style-font-size);
  font-weight: 500;

  &::placeholder {
    color: var(--tertiary-text-color);
    font-size: var(--paragraph-h3-style-font-size);
  }

  &:focus {
    border-color: var(--secondary-color);
  }
`;

export const InputDescription = styled.textarea`
  width: 100%;
  min-height: 110px;
  padding: 10px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  line-height: 1.45;
  resize: none;
  margin-top: 10px;
  font-size: var(--paragraph-sm-style-font-size);
  font-weight: 500;

  &::placeholder {
    color: var(--tertiary-text-color);
    font-size: var(--paragraph-h3-style-font-size);
  }

  &:focus {
    outline: none;
    border-color: var(--secondary-color);
  }
`;

export const ContainerSaveButton = styled.div`
  width: 100%;
  height: 60px;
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

    &:hover {
      background-color: var(--hover-active-button-background-color);
      border: var(--hover-active-button-border);
    }

    &:active {
      background-color: var(--active-buttons-background-color);
    }
  }

  .cancel-button {
    background-color: transparent;
    color: var(--tertiary-text-color);
  }
`;
