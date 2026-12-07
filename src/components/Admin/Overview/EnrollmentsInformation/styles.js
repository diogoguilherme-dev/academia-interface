import styled from 'styled-components';

export const Container = styled.section`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 32% 32% 32%;
  justify-content: space-between;
  align-items: center;

  .Cards-up-Container {
    width: 100%;
    height: 100%;
    background-color: var(--background-cards-color);
    border: 2px solid var(--border-cards-color);
    border-radius: 20px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
  }

  .title-up-container {
    font-size: 1.2rem;
    font-weight: 700;
  }

  .paragraph-up-container {
    font-size: 1.9rem;
    font-weight: 700;
  }

  .down-paragraph-up-container {
    color: var(--tertiary-text-color);

    span {
      color: var(--confirmation-color);
    }
  }
`;

export const ContainerActiveStudents = styled.section``;

export const ContainerMonthlyRevenue = styled.section``;

export const ContainerExpiredRegistrations = styled.section``;
