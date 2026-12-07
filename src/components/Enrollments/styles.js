import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';

export const EnrollmentsContainer = styled.section`
  width: 49%;
  background-color: #18181b;
  padding: 18px;
  border-radius: 12px;
  border: 3px solid var(--border-cards-color);
`;

export const ContentEnrollmentsContainer = styled.section`
  .name {
    font-size: 2rem;
  }
  .plan {
    font-size: 2rem;
    margin: 14px 0;
  }
`;

export const TitleContainer = styled.section`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const CreditCardIcon = styled(FontAwesomeIcon)`
  font-size: 30px;
  margin-right: 2px;

  path {
    fill: #fff;
  }
`;

export const StatusEnrollment = styled.div`
  display: flex;
  align-items: center;
  background-color: ${(props) => (props.$active ? 'var(--active-enrollment-color)' : 'var(--inactive-enrollment-color)')};
  width: 80px;
  height: 35px;
  border-radius: 12px;
  justify-content: center;
  border: ${(props) => (props.$active ? 'none' : '2px solid var(--inactive-point-color)')};
`;

export const ContainerStatusEnrollment = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const PointIcon = styled(FontAwesomeIcon)`
  font-size: 10px;
  margin-right: 5px;

  path {
    fill: ${(props) => (props.$active ? 'var(--active-point-color)' : 'var(--inactive-point-color)')};
  }
`;

export const EnrollmentValues = styled.div`
  p {
    font-size: 1.1rem;
    margin: 10px 0;
    color: var(--primary-text-color);
  }

  span {
    color: #fff;
    margin-left: 7px;
  }
`;

export const EnrollmentsButtons = styled.div`
  display: flex;
  justify-content: space-between;

  button {
    width: 48%;
    height: 2.6rem;
    margin-top: 10px;
    border: none;
    border-radius: 12px;

    color: #000;
    font-weight: 600;
    font-size: 15px;
  }

  .enrollment-Button-1 {
    background-color: var(--secondary-color);
  }
  .enrollment-Button-2 {
    background-color: var(--background-color);
    border: 2px solid var(--border-cards-color);
    color: #fff;
  }
`;
