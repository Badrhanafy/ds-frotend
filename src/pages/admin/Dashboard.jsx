import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const navigate = useNavigate();

  // Redirect to first section by default
  useEffect(() => {
    navigate('clients');
  }, [navigate]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <Outlet />
    </div>
  );
}