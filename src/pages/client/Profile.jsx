import { useState } from 'react';
import axios from 'axios';
import ProfileForm from '../../components/client/ProfileForm';
import Navbar from '../../components/shared/Navbar';

export default function Profile() {
  // Get auth data from localStorage
  const authData = JSON.parse(localStorage.getItem('auth'));
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    try {
      const response = await axios.put(
        `http://localhost:8000/api/users/${authData.user.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${authData.token}`
          }
        }
      );

      // Update the user data in localStorage
      const updatedAuth = {
        ...authData,
        user: response.data.user
      };
      localStorage.setItem('auth', JSON.stringify(updatedAuth));

      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      
      // Force reload to ensure all components get the updated data
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating profile');
    }
  };

  // Check if user data exists
  if (!authData?.user) {
    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-medium text-gray-900 mb-6">My Profile</h2>
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          User data not found. Please log in again.
        </div>
      </div>
    );
  }

  return (
   <>
    <Navbar/><br /><br />
     <div className="bg-white p-6 rounded-lg shadow">
         
      <h2 className="text-lg font-medium text-gray-900 mb-6">My Profile</h2>
      
      {successMessage && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
          {successMessage}
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <ProfileForm 
        user={authData.user} 
        onSubmit={handleSubmit} 
      />
    </div>
   </>
  );
}