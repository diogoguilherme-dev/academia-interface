import styled from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const Container = styled.div`
  width: 100%;
  flex: 1;
  background-color: var(--background-color);
`;

export const ContentContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media ${device.tablet} {
    padding: 24px 18px;
  }
`;

export const HeaderSection = styled.header`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h1 {
    font-size: var(--title-h1-style-font-size);
    font-weight: var(--title-h1-style-font-weight);
  }

  p {
    font-size: var(--paragraph-h3-style-font-size);
    color: var(--tertiary-text-color);
  }
`;

export const PlaceholderCard = styled.section`
  width: 100%;
  padding: 28px;
  border-radius: 18px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  display: flex;
  flex-direction: column;
  gap: 10px;

  h2 {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--secondary-color);
  }

  p {
    font-size: 0.95rem;
    line-height: 1.5;
    color: var(--muted-text-color);
  }
`;
