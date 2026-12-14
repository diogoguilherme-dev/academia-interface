import styled from 'styled-components';
import { device } from '../../../../styles/breakpoints';

export const Container = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media ${device.tablet} {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

export const StatCard = styled.article`
  width: 100%;
  min-height: 145px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 18px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;

  h2 {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--muted-text-color);
  }

  .stat-value {
    font-size: clamp(1.6rem, 2.5vw, 2rem);
    font-weight: 700;
    color: var(--primary-text-color);
  }

  .stat-subtitle {
    font-size: 0.9rem;
    color: var(--tertiary-text-color);

    span {
      color: var(--confirmation-color);
      font-weight: 600;
    }
  }
`;
