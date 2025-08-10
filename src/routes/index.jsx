import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/public/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ServicesPage from '../pages/client/ServicesPage';

import ProviderLayout from '../layouts/ProviderLayout';
import ProviderDashboard from '../pages/provider/Dashboard';

import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../pages/admin/Dashboard';

import ClientLayout from '../layouts/ClientLayout'; // 🔹 جديد
import ClientDashboard from '../pages/client/Dashboard'; // 🔹 جديد
import Bookings from '../pages/client/Bookings';
import Profile from '../pages/client/Profile';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'services', element: <ServicesPage /> },
    ],
  },
  {
    path: '/provider',
    element: <ProviderLayout />,
    children: [
      { index: true, element: <ProviderDashboard /> },
      // Add more provider routes here
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      // Add more admin routes here
    ],
  },
  {
    path: '/client',
    element: <ClientLayout />, // 🔹 بدل AdminLayout
    children: [
      { index: true, element: <ClientDashboard /> }, // 🔹 هادي هي /client
      { path: 'dashboard', element: <ClientDashboard /> }, // 🔹 هادي /client/dashboard
      { path: 'profile', element: <Profile /> },
      { path: 'bookings', element: <Bookings /> },
    ],
  },
]);

export default router;
