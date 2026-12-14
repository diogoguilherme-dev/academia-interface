import { Navigate, Outlet } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { LayoutWrapper, MainContent } from './styles';

export function UserLayout() {
  const storedUser = localStorage.getItem('academia:userData');
  const loggedInUser = storedUser ? JSON.parse(storedUser) : null;

  return loggedInUser ? (
    <LayoutWrapper>
      <Header />
      <MainContent>
        <Outlet />
      </MainContent>
      <Footer />
    </LayoutWrapper>
  ) : (
    <Navigate to="/login" replace />
  );
}
