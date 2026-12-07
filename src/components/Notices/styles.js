import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';

export const NoticesContainer = styled.section`
  width: 100%;
  min-height: 40%;
  padding: 20px;
  border-radius: 12px;
  margin-top: 20px;
  background-color: var(--background-cards-color);
  border: 3px solid var(--border-cards-color);

  .notices-title {
    font-size: 2rem;
  }
`;

export const ContentNoticesContainer = styled.section``;
export const Alert = styled.section`
  margin: 30px 0;

  .content-notice {
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .paragraph-content-notice {
    color: var(--tertiary-text-color);
  }
`;
