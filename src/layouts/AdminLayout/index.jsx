import { Outlet, Navigate } from 'react-router-dom';
import { Footer } from '../../components/Footer';
import { NavMenuAdmin } from '../../components/Admin/NavMenu';
import { Container } from './styles';

export function AdminLayout() {
  const { admin: isAdmin } = JSON.parse(
    localStorage.getItem('academia:userData'),
  );
  return isAdmin ? (
    <>
      <Container>
        <NavMenuAdmin />
        <Outlet />
      </Container>
      <Footer />
    </>
  ) : (
    <Navigate to={'/login'} />
  );
}
