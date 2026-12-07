import { faBars } from '@fortawesome/free-solid-svg-icons';
import { faBell } from '@fortawesome/free-regular-svg-icons';
import AvatarImage from '../../assets/imagem-avatar.png';
import { useUser } from '../../hooks/UserContext';

import {
  HeaderContainer,
  LinkMenu,
  LinkNav,
  ProfileConteiner,
  ContentProfileConteiner,
  ProfileInformation,
  Logout,
  BellIcon,
  HamburguerMenuIcon,
} from './styles';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';

export function Header() {
  const navigate = useNavigate();
  const { logout, userInfo } = useUser();

  function logoutUser() {
    logout();
    navigate('/login');
  }

  return (
    <>
      {userInfo.name && (
        <HeaderContainer>
          <Logo />

          <LinkMenu>
            <LinkNav to="/">Inicio</LinkNav>
            <LinkNav>Minha matrícula</LinkNav>
            <LinkNav>Avisos</LinkNav>
          </LinkMenu>

          <ProfileConteiner>
            <ContentProfileConteiner>
              <BellIcon icon={faBell} />

              <button>Suporte</button>

              <ProfileInformation>
                <img src={AvatarImage} alt="sua-imagem" />
                <p>{userInfo.name}</p>
                <HamburguerMenuIcon icon={faBars} />
              </ProfileInformation>
              <Logout onClick={logoutUser}>Sair</Logout>
            </ContentProfileConteiner>
          </ProfileConteiner>
        </HeaderContainer>
      )}
    </>
  );
}
