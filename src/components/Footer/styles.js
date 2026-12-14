import styled from 'styled-components';

export const FooterContainer = styled.footer`
  width: 100%;
  min-height: 50px;
  padding: 14px 20px;
  margin-top: auto;
  background-color: var(--background-cards-color);
  border-top: 2px solid var(--border-cards-color);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const FooterContent = styled.div`
  text-align: center;

  p {
    font-weight: 400;
    font-size: clamp(0.75rem, 1.5vw, 0.875rem);
    color: var(--muted-text-color);
  }
`;
