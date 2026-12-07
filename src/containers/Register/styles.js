import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

export const Container = styled.main`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 50px;
  background-color: #121214;
`;

export const LeftContainer = styled.main`
  width: 50%;
`;

export const InsideContainer = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ContentInsideContainer = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 550px;
  gap: 25px;

  h3 {
    width: 100%;
    font-size: 3rem;
    text-align: center;

    span {
      color: #ccff00;
    }
  }

  p {
    font-weight: 400;
    font-size: 18px;
    color: #71717a;

    span {
      color: #ccff00;
    }
  }
`;

export const IconTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  h1 {
    font-weight: 700;
    font-size: 2.5rem;

    span {
      color: #ccff00;
    }
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;

  .InputNotice {
    color: #d32f2f;
  }
`;

export const DumbbellIcon = styled(FontAwesomeIcon)`
  font-size: 60px;

  path {
    fill: #ccff00;
  }
`;

export const DownInsideContainerButtons = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

export const RightContainer = styled.main`
  width: 50vw;
  height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100vh;
    object-fit: cover;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 60%;
    background: linear-gradient(
      to bottom,
      rgba(18, 18, 20, 0) 0%,
      rgb(0, 0, 0) 100%
    );
    pointer-events: none;
  }
`;

export const Slug = styled.section`
  position: absolute;
  bottom: 140px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  z-index: 4;

  h1 {
    width: 630px;
    font-size: 58px;
    color: #fff;
    text-align: center;
  }

  p {
    color: #71717a;
    width: 620px;
    font-size: 18px;
    text-align: justify;
  }

  span {
    color: #ccff00;
  }
`;

export const LinkLogin = styled(Link)`
  color: #ccff00;
`;

export const InputRegister = styled.input`
  width: 100%;
  height: 55px;
  border-radius: 15px;
  padding: 15px;
  background-color: #18181b;
  border: 2px solid #27272a;

  &&::placeholder {
    font-size: 16px;
    color: #71717a;
  }
`;
