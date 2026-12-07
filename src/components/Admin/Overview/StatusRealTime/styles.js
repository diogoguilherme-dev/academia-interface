import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';

export const Container = styled.main`
  max-width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 20px;
  padding: 20px;
`;

export const ContentContainer = styled.main`
  max-width: 1390px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 50px;

  .title {
    font-size: 1.3rem;
    font-weight: 700;
  }

  .paragraph {
    font-size: 1.1rem;
    text-align: center;
    font-weight: 400;
    color: var(--tertiary-text-color);

    span {
      font-weight: 700;
    }
  }
`;

export const LeftContainer = styled.section`
  width: 600px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

export const MiddleContainer = styled.section`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;

  h3 {
    text-align: center;
  }

  &::after {
    content: '';
    background-color: var(--tertiary-text-color);
    opacity: 0.6;
    height: 100%;
    width: 2px;
    position: absolute;
    bottom: 0;
    right: 0;
  }
`;

export const ContainerButtons = styled.div`
  max-width: 600px;
  height: 100%;
  display: flex;
  justify-content: space-between;
  gap: 30px;
  margin-top: 10px;
`;

export const AlertStatusContainer = styled.div`
  height: 115px;
`;

export const ButtonStatus = styled.button`
  width: 150px;
  height: 50px;
  border-radius: 20px;
  font-weight: 700;

  color: ${(props) => {
    if (props.$status === 'vazia' && props.$color === 'green') {
      return 'var(--secondary-text-color)';
    }

    if (props.$status === 'moderada' && props.$color === 'yellow') {
      return 'var(--secondary-text-color)';
    }

    if (props.$status === 'cheia' && props.$color === 'red') {
      return 'var(--secondary-text-color)';
    }

    return `var(--deactivated-buttons-text-color)`;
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

    return `var(--deactivated-buttons-border-color)`;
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

    return `var(--deactivated-buttons-border-color)`;
  }};
`;

export const PointIcon = styled(FontAwesomeIcon)`
  font-size: 15px;
  margin-right: 5px;

  path {
    fill: ${(props) => {
      if (props.$color === 'green') {
        return 'var(--pointIcon-empty-button-color)';
      }

      if (props.$color === 'yellow') {
        return 'var(--pointIcon-moderate-button-color)';
      }

      if (props.$color === 'red') {
        return 'var(--pointIcon-full-button-color)';
      }
    }};
  }
`;

export const Preview = styled.div`
  width: 130px;
  margin-top: 10px;
  position: relative;

  .paragraph-preview {
    font-size: 13px;
    text-align: center;

    span {
      font-weight: 700;
      font-size: 15px;
    }
  }
`;

export const RightContainer = styled.section`
  width: 600px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ContainerAlert = styled.div`
  display: flex;
  align-items: center;

  .paragraph-alert {
    text-align: left;
    font-size: 1rem;
  }

  .alert-button {
    width: 40px;
    height: 40px;
    border: none;
  }
`;

export const EventAlert = styled.div`
  width: 60%;
  margin-right: 30px;
`;

export const ChevronIcon = styled(FontAwesomeIcon)`
  width: 100%;
  height: 100%;
  border: none;
  background-color: var(--background-cards-color);
`;
