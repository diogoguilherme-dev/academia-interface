import styled from 'styled-components';

export const Container = styled.main`
  background-color: var(--background-color);
  width: 100%;
  height: calc(100vh - 90px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
export const ContentContainer = styled.main`
  width: 70%;
  height: 100%;
  padding: 30px;
`;

export const WelcomeContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  h1 {
    font-size: 2.1rem;
  }

  p {
    font-size: 18px;
    margin-bottom: 25px;
    color: var(--primary-text-color);
  }
`;
export const UpInsideContentContainer = styled.section`
  display: flex;
  justify-content: space-between;
`;


