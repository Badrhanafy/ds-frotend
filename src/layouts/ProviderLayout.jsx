import { Outlet } from 'react-router-dom';
import ProviderSidebar from '../components/provider/Sidebar';

export default function ProviderLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <ProviderSidebar />
      <div className="flex-1 p-8">
        <Outlet />
      </div>
    </div>
  );
}