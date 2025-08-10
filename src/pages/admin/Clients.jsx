import { useState, useEffect } from 'react';
import ClientTable from '../../components/admin/ClientTable';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch clients from API
    const fetchClients = async () => {
      try {
        // Replace with actual API call
        const mockClients = [
          { id: 1, name: 'John Doe', email: 'john@example.com', joined: '2023-01-15' },
          // More mock data
        ];
        setClients(mockClients);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching clients:', error);
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Client Management</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add Client
        </button>
      </div>
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ClientTable clients={clients} />
      )}
    </div>
  );
}