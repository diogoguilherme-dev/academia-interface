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

export const HeroContainer = styled.header`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
`;

export const TitleContainer = styled.div`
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

export const SectionBlock = styled.section`
  width: 100%;
`;
