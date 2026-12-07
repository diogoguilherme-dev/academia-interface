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

export const Inputs = styled.input`
  width: 100%;
  height: 45px;
  padding: 10px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 10px;
  margin-top: 5px;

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
