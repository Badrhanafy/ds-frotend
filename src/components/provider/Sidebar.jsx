import { NavLink } from 'react-router-dom';

export default function ProviderSidebar() {
  return (
    <div className="w-64 bg-white shadow-md">
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold">Provider Dashboard</h2>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <NavLink
              to="/provider"
              end
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              Overview
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/provider/profile"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/provider/services"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              My Services
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}