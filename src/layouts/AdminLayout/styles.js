import styled from 'styled-components';
import { device } from '../../styles/breakpoints';

export const LayoutWrapper = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
  background-color: var(--background-color);

  @media ${device.laptop} {
    flex-direction: column;
  }
`;

export const ContentWrapper = styled.div`
  flex: 1;
  min-width: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  @media ${device.laptop} {
    min-height: calc(100vh - 70px);
  }
`;

export const MainContent = styled.main`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
`;
