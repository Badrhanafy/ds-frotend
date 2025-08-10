import { useState, useEffect } from 'react';
import { FaSpinner } from 'react-icons/fa';

export default function FilterSidebar({ filters, onFilterChange }) {
  const [serviceCategories, setServiceCategories] = useState(['All']);
  const [locations, setLocations] = useState(['All Areas']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFilterData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [categoriesRes, locationsRes] = await Promise.all([
          fetch('http://localhost:8000/api/service-categories'),
          fetch('http://localhost:8000/api/service-locations')
        ]);
        
        if (!categoriesRes.ok || !locationsRes.ok) {
          throw new Error('Failed to fetch filter options');
        }
        
        const categories = await categoriesRes.json();
        const locations = await locationsRes.json();
        
        setServiceCategories(categories);
        setLocations(locations);
      } catch (err) {
        console.error('Error fetching filter data:', err);
        setError(err.message);
        // Fallback to default options
        setServiceCategories(['All', 'Cleaning', 'Plumbing', 'Electrical']);
        setLocations(['All Areas', 'Downtown', 'Midtown', 'Uptown']);
      } finally {
        setLoading(false);
      }
    };

    fetchFilterData();
  }, []);

  const renderLoadingSkeleton = () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="ml-2 h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
      <div className="h-6 bg-gray-200 rounded w-3/4 mt-4"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  );

  if (error) {
    return (
      <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow">
        <div className="text-red-500 text-sm mb-2">Error: {error}</div>
        <button
          onClick={() => window.location.reload()}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold text-lg mb-4">Filters</h3>
      
      {loading ? (
        renderLoadingSkeleton()
      ) : (
        <>
          {/* Service Category Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Service Category</h4>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {serviceCategories.map(category => (
                <div key={category} className="flex items-center">
                  <input
                    id={`category-${category}`}
                    name="category"
                    type="radio"
                    checked={filters.category === category}
                    onChange={() => onFilterChange('category', category)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`category-${category}`} className="ml-2 text-sm text-gray-700">
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Location Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Location</h4>
            <div className="relative">
              {loading ? (
                <div className="flex items-center justify-center h-10 bg-gray-100 rounded">
                  <FaSpinner className="animate-spin text-gray-400" />
                </div>
              ) : (
                <select
                  value={filters.location}
                  onChange={(e) => onFilterChange('location', e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  {locations.map(location => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Price Range</h4>
            <div className="flex items-center space-x-4">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={(e) => onFilterChange('minPrice', e.target.value)}
                className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                min="0"
              />
              <span className="text-gray-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={(e) => onFilterChange('maxPrice', e.target.value)}
                className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                min="0"
              />
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Minimum Rating</h4>
            <div className="flex flex-wrap gap-2">
              {[4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center">
                  <input
                    id={`rating-${rating}`}
                    name="rating"
                    type="radio"
                    checked={filters.minRating === rating}
                    onChange={() => onFilterChange('minRating', rating)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`rating-${rating}`} className="ml-2 text-sm text-gray-700">
                    {rating}+
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Reset Filters Button */}
          <button
            onClick={() => onFilterChange('reset', true)}
            className="mt-4 w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
          >
            Reset Filters
          </button>
        </>
      )}
    </div>
  );
}