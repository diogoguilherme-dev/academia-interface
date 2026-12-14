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
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Title = styled.div`
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-cards-color);

  h2 {
    font-size: 1.25rem;
    font-weight: 700;
  }
`;

export const TableArea = styled.div`
  width: 100%;
`;
