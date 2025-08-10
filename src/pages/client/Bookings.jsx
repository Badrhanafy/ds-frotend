import { useState, useEffect } from 'react';
import axios from 'axios';
import BookingCard from '../../components/client/BookingCard';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Get auth data from localStorage
    const authData = JSON.parse(localStorage.getItem('auth'));
    
    // Check if user is authenticated
    if (!authData?.isAuthenticated || !authData?.user?.id || !authData?.token) {
      setError('Please login to view your bookings');
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/api/bookings?user_id=${authData.user.id}`,
          {
            headers: {
              Authorization: `Bearer ${authData.token}`
            }
          }
        );
        setBookings(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching bookings');
        
        // If token is invalid, clear localStorage
        if (err.response?.status === 401) {
          localStorage.removeItem('auth');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []); // Empty dependency array since we're using localStorage

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-medium text-gray-900 mb-6">My Bookings</h2>
        <p>Loading bookings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-medium text-gray-900 mb-6">My Bookings</h2>
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-medium text-gray-900 mb-6">My Bookings</h2>
      
      {bookings.length === 0 ? (
        <p className="text-gray-500">You don't have any bookings yet.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map(booking => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}