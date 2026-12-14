import styled from 'styled-components';
import { device } from '../../../styles/breakpoints';

export const NoticesContainer = styled.section`
  width: 100%;
  padding: 24px;
  border-radius: 16px;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  scroll-margin-top: 100px;

  .notices-title {
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  @media ${device.mobile} {
    padding: 18px;
  }
`;

export const NoticesList = styled.div`
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const NoticeItem = styled.article`
  padding: 16px;
  border-radius: 12px;
  background-color: var(--background-color);
  border: 1px solid var(--border-cards-color);

  h3 {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 8px;
    color: var(--primary-text-color);
  }

  p {
    font-size: 0.95rem;
    line-height: 1.5;
    color: var(--muted-text-color);
  }
`;
