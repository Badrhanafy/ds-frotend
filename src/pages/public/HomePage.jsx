// src/pages/public/HomePage.jsx
import { Link } from "react-router-dom";
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-grow flex items-center justify-center bg-gray-50">
        <div className="text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl mb-6">
            Dari Services
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Find the best service providers in your area
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/services"
              className="px-6 py-3 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition-colors text-lg font-medium"
            >
              Browse Services
            </Link>
            <Link
              to="/register?role=provider"
              className="px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-md shadow hover:bg-blue-50 transition-colors text-lg font-medium"
            >
              Become a Provider
            </Link>
          </div>
        </div>
      </div>

      {/* Footer - will be rendered by MainLayout */}
    </div>
  );
}