import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';
import { device } from '../../../../styles/breakpoints';

export const Container = styled.div`
  width: 100%;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 18px;
  padding: 24px;

  @media ${device.mobile} {
    padding: 18px;
  }
`;

export const ContentContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.6fr 1fr;
  align-items: center;
  gap: 28px;

  @media ${device.desktop} {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const LeftContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .section-title {
    font-size: 1.25rem;
    font-weight: 700;
  }

  .section-description {
    font-size: 0.95rem;
    line-height: 1.45;
    color: var(--tertiary-text-color);
  }
`;

export const MiddleContainer = styled.div`
  width: 100%;
  padding: 0 24px;
  border-left: 1px solid var(--border-cards-color);
  border-right: 1px solid var(--border-cards-color);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  .middle-title {
    font-size: 1.1rem;
    font-weight: 700;
    text-align: center;
  }

  @media ${device.desktop} {
    padding: 20px 0;
    border-left: none;
    border-right: none;
    border-top: 1px solid var(--border-cards-color);
    border-bottom: 1px solid var(--border-cards-color);
  }
`;

export const ContainerButtons = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 14px;
  flex-wrap: wrap;

  @media ${device.mobile} {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
`;

export const AlertStatusContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  @media ${device.mobile} {
    width: 100%;
    max-width: 240px;
  }
`;

export const ButtonStatus = styled.button`
  min-width: 132px;
  height: 46px;
  padding: 0 18px;
  border-radius: 16px;
  font-size: 0.95rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  color: ${(props) => {
    if (
      (props.$status === 'vazia' && props.$color === 'green') ||
      (props.$status === 'moderada' && props.$color === 'yellow') ||
      (props.$status === 'cheia' && props.$color === 'red')
    ) {
      return 'var(--secondary-text-color)';
    }
    return 'var(--deactivated-buttons-text-color)';
  }};

  border: ${(props) => {
    if (props.$status === 'vazia' && props.$color === 'green') {
      return 'var(--border-empty-button-color)';
    }
    if (props.$status === 'moderada' && props.$color === 'yellow') {
      return 'var(--border-moderate-button-color)';
    }
    if (props.$status === 'cheia' && props.$color === 'red') {
      return 'var(--border-full-button-color)';
    }
    return 'var(--deactivated-buttons-border-color)';
  }};

  background-color: ${(props) => {
    if (props.$status === 'vazia' && props.$color === 'green') {
      return 'var(--background-empty-button-color)';
    }
    if (props.$status === 'moderada' && props.$color === 'yellow') {
      return 'var(--background-moderate-button-color)';
    }
    if (props.$status === 'cheia' && props.$color === 'red') {
      return 'var(--background-full-button-color)';
    }
    return 'var(--deactivated-buttons-background-color)';
  }};

  &:hover {
    filter: brightness(1.06);
  }

  @media ${device.mobile} {
    width: 100%;
  }
`;

export const PointIcon = styled(FontAwesomeIcon)`
  font-size: 0.85rem;
  color: ${(props) => {
    if (props.$color === 'green') return 'var(--pointIcon-empty-button-color)';
    if (props.$color === 'yellow') {
      return 'var(--pointIcon-moderate-button-color)';
    }
    return 'var(--pointIcon-full-button-color)';
  }};
`;

export const Preview = styled.div`
  text-align: center;

  p {
    font-size: 0.8rem;
    line-height: 1.35;
    color: var(--tertiary-text-color);

    span {
      font-weight: 700;
      font-size: 0.9rem;
      color: var(--primary-text-color);
    }
  }
`;

export const RightContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  .right-title {
    font-size: 1.15rem;
    font-weight: 700;
  }
`;

export const ContainerAlert = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  .paragraph-alert {
    font-size: 0.95rem;
    line-height: 1.4;
    color: var(--tertiary-text-color);
  }

  .alert-button {
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s ease;

    &:hover {
      transform: scale(1.08);
    }
  }
`;

export const ChevronIcon = styled(FontAwesomeIcon)`
  font-size: 2rem;
  color: var(--secondary-color);
`;
