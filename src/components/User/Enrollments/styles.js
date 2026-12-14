import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const EnrollmentsContainer = styled.section`
  width: 100%;
  background-color: var(--background-cards-color);
  padding: 24px;
  border-radius: 16px;
  border: 2px solid var(--border-cards-color);
  scroll-margin-top: 100px;

  @media ${device.mobile} {
    padding: 18px;
  }
`;

export const ContentEnrollmentsContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;

  .name {
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 700;
  }

  .plan {
    font-size: clamp(1.3rem, 2vw, 1.65rem);
    font-weight: 700;
    text-transform: capitalize;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const CreditCardIcon = styled(FontAwesomeIcon)`
  font-size: 1.65rem;
  color: var(--secondary-color);
`;

export const ContainerStatusEnrollment = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const StatusEnrollment = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: ${(props) =>
    props.$active
      ? 'var(--active-enrollment-color)'
      : 'var(--inactive-enrollment-color)'};
  border: ${(props) =>
    props.$active
      ? '1px solid transparent'
      : '2px solid var(--inactive-point-color)'};

  span {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
`;

export const AdminBadge = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: var(--rgba-secondary-color);
  border: 1px solid var(--rgba-secondary-border);

  span {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--secondary-color);
  }
`;

export const PointIcon = styled(FontAwesomeIcon)`
  font-size: 0.6rem;
  color: ${(props) =>
    props.$active
      ? 'var(--active-point-color)'
      : 'var(--inactive-point-color)'};
`;

export const EnrollmentValues = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  p {
    font-size: 1rem;
    line-height: 1.4;
    color: var(--muted-text-color);
  }

  span {
    color: var(--primary-text-color);
    font-weight: 600;
    margin-left: 6px;
  }
`;

export const EnrollmentsButtons = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 4px;

  button {
    flex: 1;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }

  .primary-action {
    background-color: var(--secondary-color);
    border: 2px solid transparent;
    color: var(--secondary-text-color);

    &:hover {
      background-color: var(--hover-active-button-background-color);
      border: var(--hover-active-button-border);
    }

    &:active {
      background-color: var(--active-buttons-background-color);
    }
  }

  .secondary-action {
    background-color: var(--background-color);
    border: 2px solid var(--border-cards-color);
    color: var(--primary-text-color);

    &:hover {
      border-color: var(--border-hover-unselected-color);
      background-color: var(--deactivated-buttons-hover-color);
    }
  }

  @media ${device.mobile} {
    flex-direction: column;
  }
`;

export const AdminPanelLink = styled(Link)`
  flex: 1;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 12px;
  background-color: var(--secondary-color);
  border: 2px solid transparent;
  color: var(--secondary-text-color);
  font-weight: 700;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--hover-active-button-background-color);
    border: var(--hover-active-button-border);
  }

  &:active {
    background-color: var(--active-buttons-background-color);
  }
`;

export const ArrowIcon = styled(FontAwesomeIcon)`
  font-size: 0.95rem;
`;
