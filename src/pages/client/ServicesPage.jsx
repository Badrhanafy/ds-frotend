import { useState, useEffect } from 'react';
import ServiceCard from '../../components/client/ServiceCard';
import FilterSidebar from '../../components/client/FilterSidebar';
import Navbar from '../../components/shared/Navbar';

export default function ServicesPage() {
  const [filters, setFilters] = useState({
    category: 'All',
    location: 'All Areas',
    minPrice: '',
    maxPrice: '',
    minRating: 0,
    search: ''
  });

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/services');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setServices(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleFilterChange = (name, value) => {
    if (name === 'reset') {
      setFilters({
        category: 'All',
        location: 'All Areas',
        minPrice: '',
        maxPrice: '',
        minRating: 0,
        search: ''
      });
    } else {
      setFilters(prev => ({ ...prev, [name]: value }));
    }
  };

  const filteredServices = services.filter(service => {
    return (
      (filters.category === 'All' || service.category === filters.category) &&
      (filters.location === 'All Areas' || service.provider.city === filters.location) &&
      (filters.search === '' || 
        service.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        service.provider.business_name.toLowerCase().includes(filters.search.toLowerCase())) &&
      (filters.minPrice === '' || service.price >= Number(filters.minPrice)) &&
      (filters.maxPrice === '' || service.price <= Number(filters.maxPrice)) &&
      (service.provider.rating ?? 0) >= filters.minRating
    );
  });

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-500">Loading services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-red-500">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    
    <div className="container mx-auto px-4 py-8">
      
      <h1 className="text-3xl font-bold mb-8">Find Service Providers</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <FilterSidebar 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          locations={[...new Set(services.map(s => s.provider.city))]} // Extract unique cities
          categories={[...new Set(services.map(s => s.category))]} // Extract unique categories
        />
        
        <div className="flex-1">
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search by service or provider..."
              className="w-full p-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
          
          {filteredServices.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No services match your filters. Try adjusting your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map(service => (
                <ServiceCard 
                  key={service.id} 
                  service={{
                    ...service,
                    provider: service.provider.business_name,
                    location: service.provider.city,
                    rating: service.provider.rating || 0,
                    profile_image: service.provider.profile_image
                  }} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}