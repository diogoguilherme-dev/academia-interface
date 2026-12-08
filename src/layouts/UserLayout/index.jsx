import { Navigate, Outlet } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

export function UserLoyout() {
  const loggedInUser = JSON.parse(localStorage.getItem('academia:userData'));
  return loggedInUser ? (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  ) : (
    <Navigate to={'/login'} />
  );
}
