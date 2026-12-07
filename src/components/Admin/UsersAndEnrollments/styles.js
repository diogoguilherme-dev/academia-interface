import styled from 'styled-components';

export const Container = styled.main`
  width: 100%;
  height: 100vh;
  background-color: var(--background-color);
  padding: 30px;
  position: relative;
`;

export const ContentContainer = styled.div`
  width: 100%;
  height: 100%;
`;

export const TitleContainer = styled.div`
  h1 {
    font-size: var(--title-h1-style-font-size);
    font-weight: var(--title-h1-style-font-weigth);
  }
  p {
    font-size: var(--paragraph-sm-style-font-size);
    font-weight: var(--paragraph-sm-style-font-weigth);
    color: var(--tertiary-text-color);
  }
`;

export const Enrollments = styled.div`
  width: 100%;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  border-radius: 20px;
  padding: 30px 30px 10px;
  margin-top: 40px;
`;

export const ContainerButtons = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;

  button {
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

    span {
      font-size: 15px;
      font-weight: 700;
      color: var(--secondary-text-color);
      margin-right: 5px;
    }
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

export const ContainerDeleteButton = styled.div``;

export const DeleteButton = styled.div``;

export const ContainerTableEnrollments = styled.div`
  margin-top: 30px;
`;
