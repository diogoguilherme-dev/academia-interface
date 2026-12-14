import styled from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const Container = styled.div`
  width: 100%;
  flex: 1;
  background-color: var(--background-color);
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
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media ${device.tablet} {
    padding: 24px 18px;
    gap: 22px;
  }
`;

export const UpContainer = styled.header`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media ${device.mobile} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Title = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h1 {
    font-size: var(--title-h1-style-font-size);
    font-weight: var(--title-h1-style-font-weight);
  }

  p {
    font-size: var(--paragraph-h3-style-font-size);
    font-weight: var(--paragraph-h3-style-font-weight);
    color: var(--tertiary-text-color);
  }
`;

export const ButtonModalPlan = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: var(--secondary-color);
  min-width: 155px;
  height: 45px;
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

  @media ${device.mobile} {
    width: 100%;
  }
`;

export const ContainerCardPlan = styled.section`
  width: 100%;
`;
