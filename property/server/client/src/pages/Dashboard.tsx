import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Heart, Gavel } from 'lucide-react';

interface Property {
  _id: string;
  title: string;
  price: number;
  images: string[];
}

interface Bid {
  _id: string;
  property: Property;
  amount: number;
  status: string;
  date: string;
}

const Dashboard = () => {
  const { user, token } = useAuth();
  const [savedProperties, setSavedProperties] = useState<Property[]>([]);
  const [myProperties, setMyProperties] = useState<Property[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetchDashboardData();
  }, [token, user]);

  const fetchDashboardData = async () => {
    try {
      const requests = [
        axios.get(`${import.meta.env.VITE_API_URL}/api/properties`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${import.meta.env.VITE_API_URL}/api/properties/my`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${import.meta.env.VITE_API_URL}/api/bids/my`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ];

      const results = await Promise.all(requests);
      setSavedProperties(results[0].data.properties.slice(0, 3));
      setMyProperties(results[1].data);
      setBids(results[2].data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const deleteProperty = async (propertyId: string) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/properties/${propertyId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMyProperties((prev) => prev.filter((property) => property._id !== propertyId));
      toast.success('Property deleted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to delete property');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Welcome, {user?.name}!</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center">
            <Heart className="mr-2" />
            Saved Properties
          </h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="space-y-4">
              {savedProperties.map((property) => (
                <div key={property._id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                  <img
                    src={property.images[0] ? `${import.meta.env.VITE_API_URL}/${property.images[0]}` : '/placeholder.jpg'}
                    alt={property.title}
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                  <h3 className="font-semibold">{property.title}</h3>
                  <p className="text-blue-600">${property.price.toLocaleString()}</p>
                  <Link to={`/property/${property._id}`} className="text-blue-600 hover:underline">View</Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center">
            <Gavel className="mr-2" />
            Bidding History
          </h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="space-y-4">
              {bids.map((bid) => (
                <div key={bid._id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                  <h3 className="font-semibold">{bid.property.title}</h3>
                  <p>Your bid: ${bid.amount.toLocaleString()}</p>
                  <p>Status: {bid.status}</p>
                  <p className="text-sm text-gray-500">{new Date(bid.date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">My Properties</h2>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myProperties.length > 0 ? (
              myProperties.map((property) => (
                <div key={property._id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                  <img
                    src={property.images[0] ? `${import.meta.env.VITE_API_URL}/${property.images[0]}` : '/placeholder.jpg'}
                    alt={property.title}
                    className="w-full h-40 object-cover rounded mb-3"
                  />
                  <h3 className="font-semibold text-xl mb-1">{property.title}</h3>
                  <p className="text-blue-600 mb-3">${property.price.toLocaleString()}</p>
                  <div className="flex justify-between gap-2">
                    <Link
                      to={`/property/${property._id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                    <Link
                      to={`/edit-property/${property._id}`}
                      className="text-green-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteProperty(property._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-gray-600 dark:text-gray-300">You have not listed any properties yet.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;