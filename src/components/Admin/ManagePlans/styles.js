import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  height: 100vh;
  position: relative;
`;

export const ModalContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  position: absolute;
  background-color: rgba(25, 25, 25, 0.6);
  height: 100vh;
  width: 100%;
  z-index: 3;
  left: 0;
`;

export const ContentContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 30px;
`;

export const UpContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const Title = styled.div`
  h2 {
    font-size: var(--title-h1-style-font-size);
    font-weight: var(--title-h1-style-font-weigth);
  }

  p {
    font-size: var(--paragraph-h3-style-font-size);
    font-weight: (--paragraph-h3-style-font-weigth);
    color: var(--tertiary-text-color);
  }
`;

export const ButtonModalPlan = styled.button`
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

  span {
    color: var(--secondary-text-color);
    margin-right: 3px;
  }

  &:hover {
    background-color: var(--hover-active-button-background-color);
    border: var(--hover-active-button-border);
  }

  &:active {
    background-color: var(--active-buttons-background-color);
  }
`;

export const ContentPlanContainer = styled.div`
  margin-top: 70px;

  h3 {
    font-size: var(--title-h3-style-font-size);
    font-weight: var(--title-h3-style-font-weigth);
  }
`;

export const ContainerCardPlan = styled.div``;
