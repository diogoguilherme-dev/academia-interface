import { Logo } from '../../../components/Logo';
import AvatarImage from '../../../assets/imagem-avatar.png';
import {
  Container,
  ContentLeftContainer,
  LogoContainer,
  LinkNavMenu,
  NavMenu,
  ProfileContainer,
  ContentProfileContainer,
  ProfileInformation,
} from './styles';
import { useUser } from '../../../hooks/UserContext';

export function NavMenuAdmin() {
  const { userInfo } = useUser();
  return (
    <Container>
      <ContentLeftContainer>
        <LogoContainer>
          <Logo />
          <NavMenu>
            <LinkNavMenu to="/admin/dashboard">Visão geral</LinkNavMenu>

            <LinkNavMenu to="/admin/enrollments">
              Alunos & Matrículas
            </LinkNavMenu>

            <LinkNavMenu to="/admin/manage/plans">Gerenciar Planos</LinkNavMenu>

            <LinkNavMenu>Mural de Avisos</LinkNavMenu>

            <LinkNavMenu to="/admin/settings">Configurações</LinkNavMenu>
          </NavMenu>
        </LogoContainer>

        <ProfileContainer>
          <ContentProfileContainer>
            <ProfileInformation>
              <img src={AvatarImage} alt="sua-imagem" />
              <p>
                {userInfo.admin ? `${userInfo.name} (admin)` : 'Acesso negado'}
              </p>
            </ProfileInformation>
          </ContentProfileContainer>
        </ProfileContainer>
      </ContentLeftContainer>
    </Container>
  );
}
