import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  width: 100%;
  height: 100%;
`;

export const ModalContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  position: absolute;
  background-color: rgba(25, 25, 25, 0.6);
  height: 100%;
  width: 100%;
  z-index: 3;
  top: 0;
  left: 0;
`;

export const ContentContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const UpContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const Find = styled.div`
  width: 380px;
  height: 45px;

  input {
    width: 100%;
    height: 100%;
    border-radius: 10px;
    padding: 12px;

    font-size: 0.9rem;
    font-weight: 400;
    background-color: var(--background-cards-color);
    border: 2px solid var(--border-cards-color);
  }
`;

export const ContainerButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

export const DeleteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--pointIcon-full-button-color);
  width: 150px;
  height: 45px;
  border-radius: 16px;
  border: var(--border-full-button-color);
  text-decoration: none;

  color: var(--primary-text-color);
  font-weight: 700;
  font-size: 15px;

  span {
    color: var(--secondary-text-color);
    margin-right: 3px;
  }

  &:hover {
    background-color: var(--hover-inactive-button-background-color);
    border: var(--border-full-button-color);
  }

  &:active {
    background-color: var(--inactive-buttons-background-color);
  }
`;

export const LinkEnrollment = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--secondary-color);
  width: 150px;
  height: 45px;
  border-radius: 16px;
  border: none;
  text-decoration: none;

  color: var(--secondary-text-color);
  font-weight: 700;
  font-size: 15px;

  span {
    color: var(--secondary-text-color);
    margin-right: 3px;
  }

  &:hover {
    background-color: var(--hover-active-button-background-color);
    border: var(--hover-active-button-border);
  }

  &:active {
    background-color: var(--active-buttons-background-color);
  }
`;

export const ContainerTableEnrollments = styled.div`
  margin-top: 20px;
`;

export const HeaderRow = styled.div`
  display: grid;
  grid-template-columns: 19% 17% 20% 12% 13% 10% 12%;
  position: relative;
  height: 25px;

  p {
    color: var(--tertiary-text-color);
  }

  &::after {
    content: '';
    background-color: var(--tertiary-text-color);
    opacity: 0.6;
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: 0;
    left: 0;
  }
`;

export const TitleHeader = styled.div``;

export const DataRow = styled.div`
  width: 100%;
  height: 52px;
  display: grid;
  grid-template-columns: 19% 17% 20% 12% 13% 10% 12%;
  position: relative;

  p {
    font-size: 17px;
    font-weight: 500;
  }

  &::after {
    content: '';
    background-color: var(--tertiary-text-color);
    opacity: 0.6;
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: 0;
    left: 0;
  }
`;

export const ContainerCkeckbox = styled.div`
  width: 25px;
  margin-right: 10px;
`;

export const Checkbox = styled.input.attrs({ type: 'checkbox' })`
  appearance: none;
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  min-width: 18px;
  border: 1.5px solid var(--border-cards-color);
  border-radius: 4px;
  background-color: var(--background-color);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--secondary-color);
  }

  &:checked {
    background-color: var(--secondary-color);
    border-color: var(--secondary-color);
  }

  &:checked::after {
    content: '✓';
    color: var(--background-color);
    font-size: 13px;
    font-weight: 800;
  }
`;

export const Cell = styled.div`
  display: flex;

  align-items: center;

  .button-radial {
    width: 20px;
    height: 20px;
    margin-right: 10px;
  }
`;

export const StudantName = styled.div`
  display: block;
  max-width: 180px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #fff;
  font-weight: 500;
`;

export const Status = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 25px;
  width: 60px;
  background-color: ${(props) => (props.$status ? 'var(--active-enrollment-color)' : 'var(--hover-inactive-button-background-color)')};
  border-radius: 7px;

  p {
  }
`;

export const ContainerActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  border-radius: 6px;
  width: 50px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  cursor: pointer;
  transition: all 0.2s ease;

  svg {
    font-size: 14px;
  }

  &.edit:hover {
    background-color: rgba(200, 245, 30, 0.1);

    &:hover {
      path {
        color: #c8f51e;
      }
    }
  }

  &.delete:hover {
    background-color: rgba(239, 68, 68, 0.1);

    path {
      color: var(--alert-color);
    }
  }
`;

export const PenToSquareIcon = styled(FontAwesomeIcon)`
  path {
    color: var(--tertiary-text-color);
  }
`;

export const TrashCanIcon = styled(FontAwesomeIcon)`
  path {
    color: var(--tertiary-text-color);
  }
`;

export const ContainerInformation = styled.div`
  height: 50px;
  display: flex;
  align-items: center;

  p {
    color: var(--tertiary-text-color);
  }
`;
