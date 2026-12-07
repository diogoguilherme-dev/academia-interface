import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const LContainer = styled.section`
  background-color: var(--background-color);
  display: flex;
  height: 100vh;
  width: 100vw;
`;

export const Container = styled.div`
  width: 370px;
  height: 100%;
  background-color: var(--background-cards-color);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const ContentLeftContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
`;

export const LogoContainer = styled.div`
  margin-top: 20px;
  width: 100%;
`;

export const NavMenu = styled.nav`
  width: 100%;
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 35px;
`;

export const ProfileContainer = styled.div``;

export const ContentProfileContainer = styled.div``;

export const ProfileInformation = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;

  img {
    width: 50px;
    border-radius: 100%;
  }

  p {
    font-weight: 700;
    font-size: 18px;
  }
`;

export const LinkNavMenu = styled(Link)`
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: 700;
`;
