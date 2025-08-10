import { NavLink } from 'react-router-dom';
import {
  ChartBarIcon,
  UsersIcon,
  BriefcaseIcon,
  CogIcon,
  ArrowLeftOnRectangleIcon
} from '@heroicons/react/24/outline';

export default function AdminSidebar() {
  return (
    <div className="w-64 bg-white shadow-md">
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold flex items-center">
          <BriefcaseIcon className="h-6 w-6 mr-2 text-blue-600" />
          Admin Dashboard
        </h2>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <ChartBarIcon className="h-5 w-5 mr-3" />
              Dashboard
            </NavLink>
          </li>
          
          <li>
            <NavLink
              to="/admin/clients"
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <UsersIcon className="h-5 w-5 mr-3" />
              Clients
            </NavLink>
          </li>
          
          <li>
            <NavLink
              to="/admin/service-providers"
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <BriefcaseIcon className="h-5 w-5 mr-3" />
              Service Providers
            </NavLink>
          </li>
          
          <li>
            <NavLink
              to="/admin/settings"
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <CogIcon className="h-5 w-5 mr-3" />
              Settings
            </NavLink>
          </li>
        </ul>
        
        <div className="mt-8 pt-4 border-t">
          <button className="flex items-center w-full px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
            <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
}