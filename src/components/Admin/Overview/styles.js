import styled from 'styled-components';

export const Container = styled.main`
  width: 100%;
  height: 100vh;
  position: relative;
  background-color: var(--background-color);
`;

export const ContentContainer = styled.main`
  width: 100%;
  height: 100%;
  padding: 30px;
`;

export const ModalDate = styled.section`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  position: absolute;
  background-color: rgba(25, 25, 25, 0.6);
  height: 100%;
  width: 100%;
  z-index: 3;
`;

export const HeroContainer = styled.section`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const TitleContainer = styled.div``;

export const Title = styled.div`
  font-size: 2rem;
  font-weight: 700;
`;

export const Description = styled.div`
  font-weight: 500;
  color: var(--tertiary-color);
`;

export const Find = styled.div`
  width: 220px;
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

export const UpContainer = styled.section`
  width: 100%;
  height: 170px;
  margin-top: 45px;
`;

export const ContainerStatusRealTime = styled.section`
  width: 100%;
  height: 190px;
  margin-top: 20px;
`;

export const ContainerLastEnrollments = styled.section`
  margin-top: 20px;
  width: 100%;
`;
