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
    gap: 20px;
  }
`;

export const TitleContainer = styled.header`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h1 {
    font-size: var(--title-h1-style-font-size);
    font-weight: var(--title-h1-style-font-weight);
    color: var(--primary-text-color);
  }

  p {
    font-size: var(--paragraph-h3-style-font-size);
    color: var(--tertiary-text-color);
  }
`;

export const EnrollmentsSection = styled.section`
  width: 100%;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 18px;
  padding: 24px;

  @media ${device.mobile} {
    padding: 18px;
  }
`;
