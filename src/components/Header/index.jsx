import { useState } from 'react';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { faBell } from '@fortawesome/free-regular-svg-icons';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AvatarImage from '../../assets/imagem-avatar.png';
import { useUser } from '../../hooks/UserContext';
import { Logo } from '../Logo';
import {
  HeaderContainer,
  HeaderContent,
  BrandLink,
  NavMenu,
  NavRouteLink,
  NavAnchorLink,
  AdminNavLink,
  ActionsContainer,
  IconButton,
  BellIcon,
  ActionButton,
  ProfileBadge,
  LogoutButton,
  MobileMenuButton,
  MenuIcon,
  MobileDrawer,
  MobileProfileRow,
  MobileNavList,
  MobileActionsList,
} from './styles';

export function Header() {
  const navigate = useNavigate();
  const { logout, userInfo } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!userInfo?.name) return null;

  function handleLogout() {
    setMenuOpen(false);
    logout();
    navigate('/login');
  }

  function handleComingSoon(feature) {
    setMenuOpen(false);
    toast.info(`${feature} estará disponível em breve.`);
  }

  return (
    <HeaderContainer>
      <HeaderContent>
        <BrandLink to="/" aria-label="Ir para o início">
          <Logo />
        </BrandLink>

        <NavMenu aria-label="Navegação principal">
          <NavRouteLink to="/">Início</NavRouteLink>
          {!userInfo?.admin && (
            <NavAnchorLink href="#minha-matricula">
              Minha matrícula
            </NavAnchorLink>
          )}
          <NavAnchorLink href="#avisos">Avisos</NavAnchorLink>
          {userInfo?.admin && (
            <AdminNavLink to="/admin/dashboard">Painel Admin</AdminNavLink>
          )}
        </NavMenu>

        <ActionsContainer>
          <IconButton
            type="button"
            aria-label="Notificações"
            onClick={() => handleComingSoon('Central de notificações')}
          >
            <BellIcon icon={faBell} />
          </IconButton>

          <ActionButton
            type="button"
            onClick={() => handleComingSoon('Suporte ao aluno')}
          >
            Suporte
          </ActionButton>

          <ProfileBadge>
            <img src={AvatarImage} alt={`Foto de perfil de ${userInfo.name}`} />
            <span>{userInfo.name}</span>
          </ProfileBadge>

          <LogoutButton type="button" onClick={handleLogout}>
            Sair
          </LogoutButton>
        </ActionsContainer>

        <MobileMenuButton
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MenuIcon icon={menuOpen ? faXmark : faBars} />
        </MobileMenuButton>
      </HeaderContent>

      {menuOpen && (
        <MobileDrawer>
          <MobileProfileRow>
            <img src={AvatarImage} alt={`Foto de perfil de ${userInfo.name}`} />
            <span>{userInfo.name}</span>
          </MobileProfileRow>

          <MobileNavList aria-label="Navegação mobile">
            <NavRouteLink to="/" onClick={() => setMenuOpen(false)}>
              Início
            </NavRouteLink>
            {!userInfo?.admin && (
              <NavAnchorLink
                href="#minha-matricula"
                onClick={() => setMenuOpen(false)}
              >
                Minha matrícula
              </NavAnchorLink>
            )}
            <NavAnchorLink href="#avisos" onClick={() => setMenuOpen(false)}>
              Avisos
            </NavAnchorLink>
            {userInfo?.admin && (
              <AdminNavLink
                to="/admin/dashboard"
                onClick={() => setMenuOpen(false)}
              >
                Painel Admin
              </AdminNavLink>
            )}
          </MobileNavList>

          <MobileActionsList>
            <ActionButton
              type="button"
              onClick={() => handleComingSoon('Central de notificações')}
            >
              Notificações
            </ActionButton>
            <ActionButton
              type="button"
              onClick={() => handleComingSoon('Suporte ao aluno')}
            >
              Suporte
            </ActionButton>
            <LogoutButton type="button" onClick={handleLogout}>
              Sair
            </LogoutButton>
          </MobileActionsList>
        </MobileDrawer>
      )}
    </HeaderContainer>
  );
}
