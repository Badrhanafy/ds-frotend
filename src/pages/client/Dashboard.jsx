import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Navbar from '../../components/shared/Navbar';

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Get user data from localStorage
  const authData = JSON.parse(localStorage.getItem('auth'));
  const userName = authData?.user?.name || 'User';

  return (
    <div className="min-h-screen bg-gray-100">
        <Navbar/><br /><br />
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold text-gray-900">Client Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                Welcome, {userName}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow">
            <nav className="space-y-1">
              <Link
                to="/client/dashboard"
                className={`block px-4 py-2 rounded-md ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard Overview
              </Link>
              <Link
                to="/client/profile"
                className={`block px-4 py-2 rounded-md ${activeTab === 'profile' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                onClick={() => setActiveTab('profile')}
              >
                My Profile
              </Link>
              <Link
                to="/client/bookings"
                className={`block px-4 py-2 rounded-md ${activeTab === 'bookings' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                onClick={() => setActiveTab('bookings')}
              >
                My Bookings
              </Link>
            </nav>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}