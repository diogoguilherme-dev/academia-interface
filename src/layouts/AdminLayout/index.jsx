import { Outlet, Navigate } from 'react-router-dom';
import { Footer } from '../../components/Footer';
import { NavMenuAdmin } from '../../components/Admin/NavMenu';
import { LayoutWrapper, ContentWrapper, MainContent } from './styles';

export function AdminLayout() {
  const storedUser = localStorage.getItem('academia:userData');
  const userData = storedUser ? JSON.parse(storedUser) : null;
  const isAdmin = Boolean(userData?.admin);

  return isAdmin ? (
    <LayoutWrapper>
      <NavMenuAdmin />
      <ContentWrapper>
        <MainContent>
          <Outlet />
        </MainContent>
        <Footer />
      </ContentWrapper>
    </LayoutWrapper>
  ) : (
    <Navigate to="/login" replace />
  );
}
