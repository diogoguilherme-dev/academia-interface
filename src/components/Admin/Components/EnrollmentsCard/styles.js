import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import { device } from '../../../../styles/breakpoints';

export const Container = styled.div`
  width: 100%;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--overlay-backdrop-color);
  z-index: 40;
`;

export const ContentContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const UpContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media ${device.tablet} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Find = styled.div`
  width: 100%;
  max-width: 380px;
  height: 44px;

  input {
    width: 100%;
    height: 100%;
    border-radius: 10px;
    padding: 0 14px;
    font-size: 0.95rem;
    background-color: var(--background-color);
    border: 2px solid var(--border-cards-color);
    transition: border-color 0.2s ease;

    &::placeholder {
      color: var(--tertiary-text-color);
    }

    &:focus {
      border-color: var(--secondary-color);
    }
  }

  @media ${device.tablet} {
    max-width: 100%;
  }
`;

export const ContainerButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  @media ${device.mobile} {
    flex-direction: column;
    width: 100%;

    a,
    button {
      width: 100%;
    }
  }
`;

export const DeleteButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: var(--pointIcon-full-button-color);
  min-width: 145px;
  height: 44px;
  padding: 0 16px;
  border-radius: 14px;
  border: var(--border-full-button-color);
  color: var(--primary-text-color);
  font-weight: 700;
  font-size: 0.95rem;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--hover-inactive-button-background-color);
  }

  &:active {
    background-color: var(--inactive-buttons-background-color);
  }
`;

export const LinkEnrollment = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: var(--secondary-color);
  min-width: 165px;
  height: 44px;
  padding: 0 18px;
  border-radius: 14px;
  border: 2px solid transparent;
  color: var(--secondary-text-color);
  font-weight: 700;
  font-size: 0.95rem;
  transition: all 0.2s ease;

  span {
    color: var(--secondary-text-color);
    font-size: 1.1rem;
  }

  &:hover {
    background-color: var(--hover-active-button-background-color);
    border: var(--hover-active-button-border);
  }

  &:active {
    background-color: var(--active-buttons-background-color);
  }
`;

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const EnrollmentsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  thead th {
    padding: 12px 10px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--tertiary-text-color);
    border-bottom: 1px solid var(--border-cards-color);
    white-space: nowrap;
  }

  tbody tr {
    border-bottom: 1px solid var(--border-cards-color);
    transition: background-color 0.15s ease;

    &:hover {
      background-color: rgba(255, 255, 255, 0.02);
    }
  }

  tbody td {
    padding: 14px 10px;
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--primary-text-color);
    vertical-align: middle;
  }

  .plan-cell {
    text-transform: capitalize;
  }

  .email-cell {
    max-width: 210px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media ${device.tablet} {
    thead {
      display: none;
    }

    tbody {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    tbody tr {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 16px;
      border-radius: 14px;
      background-color: var(--background-color);
      border: 1px solid var(--border-cards-color);
    }

    tbody td {
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 0.9rem;

      &::before {
        content: attr(data-label);
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--tertiary-text-color);
        flex-shrink: 0;
      }
    }

    .email-cell {
      max-width: 100%;
      white-space: normal;
      word-break: break-all;
      text-align: right;
    }
  }
`;

export const StudentCell = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
`;

export const Checkbox = styled.input.attrs({ type: 'checkbox' })`
  appearance: none;
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  min-width: 18px;
  border: 1.5px solid var(--border-hover-unselected-color);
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
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 800;
  }
`;

export const StudentName = styled.span`
  max-width: 180px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--primary-text-color);
  font-weight: 600;

  @media ${device.tablet} {
    max-width: 200px;
  }
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 700;
  background-color: ${(props) =>
    props.$status
      ? 'var(--active-enrollment-color)'
      : 'var(--hover-inactive-button-background-color)'};
  color: var(--primary-text-color);
`;

export const ContainerActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  border-radius: 8px;
  width: 36px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--tertiary-text-color);
  transition: all 0.2s ease;

  svg {
    font-size: 0.95rem;
  }

  &.edit:hover {
    background-color: var(--rgba-secondary-color);
    color: var(--secondary-color);
  }

  &.delete:hover {
    background-color: var(--inactive-buttons-background-color);
    color: var(--alert-color);
  }
`;

export const PenToSquareIcon = styled(FontAwesomeIcon)``;

export const TrashCanIcon = styled(FontAwesomeIcon)``;

export const ContainerInformation = styled.div`
  padding-top: 4px;

  p {
    font-size: 0.9rem;
    color: var(--tertiary-text-color);
  }
`;
