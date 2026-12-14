import { useState } from 'react';
import {
  faBars,
  faRightFromBracket,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AvatarImage from '../../../assets/imagem-avatar.png';
import { useUser } from '../../../hooks/UserContext';
import { Logo } from '../../Logo';
import {
  MobileTopBar,
  HamburgerButton,
  MenuIcon,
  Backdrop,
  SidebarContainer,
  SidebarContent,
  TopSection,
  NavMenu,
  LinkNavMenu,
  NoticeMenuButton,
  BottomSection,
  ProfileInformation,
  LogoutAdminButton,
  LogoutIcon,
} from './styles';

export function NavMenuAdmin() {
  const { userInfo, logout } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleLogout() {
    setMobileOpen(false);
    logout();
    navigate('/login');
  }

  function handleNoticesClick() {
    setMobileOpen(false);
    toast.info('Mural de Avisos estará disponível em breve.');
  }

  return (
    <>
      <MobileTopBar>
        <Logo />
        <HamburgerButton
          type="button"
          aria-expanded={mobileOpen}
          aria-label={
            mobileOpen
              ? 'Fechar menu administrativo'
              : 'Abrir menu administrativo'
          }
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <MenuIcon icon={mobileOpen ? faXmark : faBars} />
        </HamburgerButton>
      </MobileTopBar>

      {mobileOpen && <Backdrop onClick={() => setMobileOpen(false)} />}

      <SidebarContainer
        $mobileOpen={mobileOpen}
        aria-label="Menu administrativo"
      >
        <SidebarContent>
          <TopSection>
            <Logo />
            <NavMenu aria-label="Navegação do painel">
              <LinkNavMenu
                to="/admin/dashboard"
                $active={location.pathname === '/admin/dashboard'}
                onClick={() => setMobileOpen(false)}
              >
                Visão geral
              </LinkNavMenu>
              <LinkNavMenu
                to="/admin/enrollments"
                $active={location.pathname === '/admin/enrollments'}
                onClick={() => setMobileOpen(false)}
              >
                Alunos & Matrículas
              </LinkNavMenu>
              <LinkNavMenu
                to="/admin/manage/plans"
                $active={location.pathname === '/admin/manage/plans'}
                onClick={() => setMobileOpen(false)}
              >
                Gerenciar Planos
              </LinkNavMenu>
              <NoticeMenuButton type="button" onClick={handleNoticesClick}>
                Mural de Avisos
              </NoticeMenuButton>
              <LinkNavMenu
                to="/admin/settings"
                $active={location.pathname === '/admin/settings'}
                onClick={() => setMobileOpen(false)}
              >
                Configurações
              </LinkNavMenu>
            </NavMenu>
          </TopSection>

          <BottomSection>
            <ProfileInformation>
              <img
                src={AvatarImage}
                alt={`Foto de ${userInfo?.name || 'Administrador'}`}
              />
              <p>
                {userInfo?.admin
                  ? `${userInfo.name} (admin)`
                  : 'Acesso restrito'}
              </p>
            </ProfileInformation>

            <LogoutAdminButton type="button" onClick={handleLogout}>
              <LogoutIcon icon={faRightFromBracket} />
              Sair
            </LogoutAdminButton>
          </BottomSection>
        </SidebarContent>
      </SidebarContainer>
    </>
  );
}
