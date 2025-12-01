import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../../components/Layout/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import ProductsPage from '../pages/ProductsPage';
import Login from '../pages/Login';
import ProvidersPage from '../pages/ProvidersPage';
import UsersPage from '../pages/UsersPage';
import Reports from '../../components/Reports/Reports';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="providers" element={<ProvidersPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
