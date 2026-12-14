import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { device } from '../../styles/breakpoints';

export const Container = styled.main`
  width: 100%;
  min-height: 100vh;
  display: flex;
  background-color: var(--background-color);
`;

export const LeftContainer = styled.section`
  width: 50%;
  min-height: 100vh;
  padding: 40px 24px;
  display: flex;
  justify-content: center;
  align-items: center;

  @media ${device.laptop} {
    width: 100%;
  }

  @media ${device.mobile} {
    padding: 32px 18px;
  }
`;

export const ContentInsideContainer = styled.div`
  width: 100%;
  max-width: 460px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

export const HeaderGroup = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;

  h1 {
    font-size: clamp(1.85rem, 3.2vw, 2.65rem);
    font-weight: 700;
    color: var(--primary-text-color);
  }

  p {
    font-size: clamp(0.95rem, 1.4vw, 1.05rem);
    color: var(--tertiary-text-color);
  }
`;

export const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FieldGroup = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .input-notice {
    font-size: 0.85rem;
    color: var(--alert-color);
  }
`;

export const InputLogin = styled.input`
  width: 100%;
  height: 54px;
  border-radius: 14px;
  padding: 0 16px;
  font-size: 1rem;
  background-color: var(--background-cards-color);
  border: 2px solid var(--border-cards-color);
  transition: border-color 0.2s ease;

  &::placeholder {
    font-size: 0.95rem;
    color: var(--tertiary-text-color);
  }

  &:focus {
    border-color: var(--secondary-color);
  }

  @media ${device.mobile} {
    height: 48px;
  }
`;

export const DownInsideContainerButtons = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const RememberLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--muted-text-color);
  cursor: pointer;

  input[type='checkbox'] {
    accent-color: var(--secondary-color);
    width: 16px;
    height: 16px;
    cursor: pointer;
  }
`;

export const ForgotPasswordButton = styled.button`
  background: transparent;
  border: none;
  font-size: 0.9rem;
  color: var(--muted-text-color);
  transition: color 0.2s ease;

  &:hover {
    color: var(--secondary-color);
  }
`;

export const FooterText = styled.p`
  font-size: 0.95rem;
  color: var(--tertiary-text-color);
  text-align: center;
`;

export const LinkHome = styled(Link)`
  color: var(--secondary-color);
  font-weight: 700;

  &:hover {
    text-decoration: underline;
  }
`;

export const RightContainer = styled.aside`
  width: 50%;
  min-height: 100vh;
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(18, 18, 20, 0.15) 0%,
      rgba(0, 0, 0, 0.92) 100%
    );
    pointer-events: none;
  }

  @media ${device.laptop} {
    display: none;
  }
`;

export const Slug = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 560px;
  padding: 0 36px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;

  h2 {
    font-size: clamp(2rem, 3.2vw, 3rem);
    font-weight: 700;
    line-height: 1.15;
    color: var(--primary-text-color);

    span {
      color: var(--secondary-color);
    }
  }

  p {
    color: var(--muted-text-color);
    font-size: 1.05rem;
    line-height: 1.5;
  }
`;
