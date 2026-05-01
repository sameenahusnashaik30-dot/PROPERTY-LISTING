import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Users, Home, Trash2 } from 'lucide-react';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface Property {
  _id: string;
  title: string;
  status: string;
  createdBy: { name: string };
}

const AdminPanel = () => {
  const { token } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'users') {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/users`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(response.data);
      } else {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/properties`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProperties(response.data.properties);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const deleteUser = async (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('User deleted successfully');
        fetchData();
      } catch (error: any) {
        toast.error(error.response?.data?.error || 'Failed to delete user');
      }
    }
  };

  const deleteProperty = async (propertyId: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/properties/${propertyId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Property deleted successfully');
        fetchData();
      } catch (error: any) {
        toast.error(error.response?.data?.error || 'Failed to delete property');
      }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

      <div className="mb-6">
        <button
          onClick={() => setActiveTab('users')}
          className={`mr-4 px-4 py-2 rounded ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
        >
          <Users className="inline mr-2" size={20} />
          Manage Users
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-4 py-2 rounded ${activeTab === 'properties' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
        >
          <Home className="inline mr-2" size={20} />
          Manage Properties
        </button>
      </div>

      {activeTab === 'users' && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Users</h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Role</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} className="border-t border-gray-200 dark:border-gray-600">
                      <td className="px-4 py-2">{user.name}</td>
                      <td className="px-4 py-2">{user.email}</td>
                      <td className="px-4 py-2">{user.role}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'properties' && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Properties</h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-2 text-left">Title</th>
                    <th className="px-4 py-2 text-left">Owner</th>
                    <th className="px-4 py-2 text-left">Status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((property) => (
                    <tr key={property._id} className="border-t border-gray-200 dark:border-gray-600">
                      <td className="px-4 py-2">{property.title}</td>
                      <td className="px-4 py-2">{property.createdBy.name}</td>
                      <td className="px-4 py-2">{property.status}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => deleteProperty(property._id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;