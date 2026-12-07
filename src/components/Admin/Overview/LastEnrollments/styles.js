import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Container = styled.main`
  width: 100%;
  height: 100%;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 20px;
  padding: 30px 30px 10px;
`;

export const ContentContainer = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const Title = styled.section`
  position: relative;
  height: 35px;

  &::after {
    content: '';
    background-color: var(--tertiary-text-color);
    opacity: 0.6;
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: 0;
    left: 0;
  }
`;

export const UpContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--secondary-color);
    width: 150px;
    height: 45px;
    border-radius: 16px;
    border: none;

    color: var(--secondary-text-color);
    font-weight: 700;
    font-size: 15px;

    &:hover {
      background-color: var(--hover-button-background-color);
      border: var(--hover-button-border);
    }

    &:active {
      background-color: var(--active-buttons-background-color);
    }
  }

  span {
    font-size: 15px;
    font-weight: 700;
    color: var(--secondary-text-color);
    margin-right: 5px;
  }
`;

export const Find = styled.div`
  width: 380px;
  height: 42px;

  input {
    width: 100%;
    height: 100%;
    border-radius: 10px;
    padding: 12px;

    font-size: 0.9rem;
    font-weight: 400;
    background-color: var(--background-cards-color);
    border: 2px solid var(--border-cards-color);
  }
`;

export const LinkEnrollment = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--secondary-color);
  width: 150px;
  height: 45px;
  border-radius: 16px;
  border: none;
  text-decoration: none;

  color: var(--secondary-text-color);
  font-weight: 700;
  font-size: 15px;

  &:hover {
    background-color: var(--hover-button-background-color);
    border: var(--hover-button-border);
  }

  &:active {
    background-color: var(--active-buttons-background-color);
  }
`;

export const ContentContainerLastEnrollments = styled.div``;
