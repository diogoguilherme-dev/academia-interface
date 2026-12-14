import styled from 'styled-components';
import { device } from '../../styles/breakpoints';

export const Container = styled.div`
  width: 100%;
  flex: 1;
  background-color: var(--background-color);
  display: flex;
  justify-content: center;
`;

export const ContentContainer = styled.div`
  width: 100%;
  max-width: 1280px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media ${device.tablet} {
    padding: 24px 20px;
    gap: 20px;
  }
`;

export const WelcomeContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h1 {
    font-size: clamp(1.65rem, 3vw, 2.15rem);
    font-weight: 700;
    color: var(--primary-text-color);
  }

  p {
    font-size: clamp(0.95rem, 1.5vw, 1.1rem);
    color: var(--muted-text-color);
  }
`;

export const CardsGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;

  @media ${device.laptop} {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;
