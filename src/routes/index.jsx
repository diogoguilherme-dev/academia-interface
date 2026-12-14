import { Navigate, Route, Routes } from 'react-router-dom';
import { Login } from '../containers/Login';
import { Register } from '../containers/Register';
import { Home } from '../containers/Home';
import { Plan } from '../containers/Plan';
import { UserLayout } from '../layouts/UserLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { Settings } from '../containers/Admin/Settings';
import { UsersAndEnrollments } from '../components/Admin/UsersAndEnrollments';
import { Overview } from '../components/Admin/Overview';
import { ManagePlans } from '../components/Admin/ManagePlans';

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<Overview />} />
        <Route path="/admin/enrollments" element={<UsersAndEnrollments />} />
        <Route path="/admin/manage/plans" element={<ManagePlans />} />
        <Route path="/admin/settings" element={<Settings />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
      <Route path="/plano" element={<Plan />} />
    </Routes>
  );
}
