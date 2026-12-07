import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const HeaderContainer = styled.header`
  padding: 0 45px;
  width: 100%;
  height: 92px;
  background-color: var(--background-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;

  &::after {
    content: '';
    width: 100%;
    height: 3px;
    background-color: var(--border-cards-color);
    position: absolute;
    left: 0;
    bottom: 0;
  }
`;

export const LinkMenu = styled.div`
  width: 440px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const LinkNav = styled(Link)`
  text-decoration: none;
  font-size: 18px;
  font-weight: 700;
`;

export const ProfileConteiner = styled.div`
  width: 400px;
`;

export const ContentProfileConteiner = styled.div`
  height: 50px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  button {
    width: 160px;
    height: 100%;
    background-color: var(--background-cards-color);
    border: 2px solid var(--border-cards-color);
    border-radius: 12px;

    font-weight: 700;
  }
`;

export const ProfileInformation = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;

  img {
    width: 36px;
    border-radius: 100%;
  }

  p {
    font-weight: 700;
    font-size: 18px;
  }
`;

export const Logout = styled.button``;

export const HamburguerMenuIcon = styled(FontAwesomeIcon)`
  font-size: 22px;

  path {
    fill: #fff;
  }
`;

export const BellIcon = styled(FontAwesomeIcon)`
  font-size: 25px;
`;
