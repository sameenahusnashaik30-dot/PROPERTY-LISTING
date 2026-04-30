import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { MapPin, Home, Edit3, Trash2, ExternalLink } from 'lucide-react';

interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  type: string;
  status: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  amenities: string[];
  latitude?: number;
  longitude?: number;
  createdBy: { _id: string; name: string; email?: string; phone?: string };
}

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/properties/${id}`);
      setProperty(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching property:', error);
      setLoading(false);
    }
  };

  const handleBid = async () => {
    if (!token) {
      toast.error('Please login to place a bid');
      return;
    }
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/bids`,
        { propertyId: id, amount: Number(bidAmount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Bid placed successfully!');
      setBidAmount('');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to place bid');
    }
  };

  const handleDelete = async () => {
    if (!property) return;
    if (!window.confirm('Delete this property?')) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/properties/${property._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Property deleted successfully');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to delete property');
    }
  };

  const handleOpenMap = () => {
    if (!property) return;
    const query = encodeURIComponent(property.location || `${property.latitude},${property.longitude}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const isOwner = property?.createdBy._id === user?._id;

  if (loading) return <div className="text-center">Loading...</div>;
  if (!property) return <div className="text-center">Property not found</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="mb-4">
            <img
              src={property.images[0] ? `${import.meta.env.VITE_API_URL}/${property.images[0]}` : '/placeholder.jpg'}
              alt={property.title}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {property.images.slice(1).map((image, index) => (
              <img
                key={index}
                src={`${import.meta.env.VITE_API_URL}/${image}`}
                alt={`${property.title} ${index + 2}`}
                className="w-full h-20 object-cover rounded"
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
            <h1 className="text-3xl font-bold">{property.title}</h1>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleOpenMap}
                className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-2 rounded-lg hover:bg-gray-300"
              >
                <ExternalLink size={16} />
                View on map
              </button>
              {(user?.role === 'admin' || isOwner) && (
                <>
                  <button
                    onClick={() => navigate(`/edit-property/${property._id}`)}
                    className="flex items-center gap-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700"
                  >
                    <Edit3 size={16} />
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
          <p className="text-2xl font-semibold text-blue-600 mb-4">${property.price.toLocaleString()}</p>
          <p className="flex items-center mb-2">
            <MapPin className="mr-2" size={20} />
            {property.location}
          </p>
          <p className="flex items-center mb-2">
            <Home className="mr-2" size={20} />
            {property.type}
          </p>
          {property.bedrooms && (
            <p className="mb-2">Bedrooms: {property.bedrooms}</p>
          )}
          {property.bathrooms && (
            <p className="mb-2">Bathrooms: {property.bathrooms}</p>
          )}
          {property.area && (
            <p className="mb-2">Area: {property.area} sq ft</p>
          )}
          <p className="mb-4">Status: {property.status}</p>
          <p className="mb-4">{property.description}</p>
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Amenities:</h3>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity, index) => (
                <span key={index} className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Contact Seller</h3>
            <p className="mb-1">Name: {property.createdBy.name}</p>
            {property.createdBy.email && (
              <p className="mb-1">
                Email: <a href={`mailto:${property.createdBy.email}`} className="text-blue-600 hover:underline">{property.createdBy.email}</a>
              </p>
            )}
            {property.createdBy.phone && (
              <p className="mb-1">
                Phone: <a href={`tel:${property.createdBy.phone}`} className="text-blue-600 hover:underline">{property.createdBy.phone}</a>
              </p>
            )}
            {!property.createdBy.email && !property.createdBy.phone && (
              <p className="text-gray-500">Contact information is not available.</p>
            )}
          </div>

          {property.latitude && property.longitude && (
            <div className="mb-6 bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold mb-3">Property Location</h3>
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d${property.longitude}!3d${property.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${property.latitude}%2C${property.longitude}!5e0!3m2!1sen!2sus!4v1234567890`}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}

          {property.status === 'available' && token && (
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Place a Bid</h3>
              <div className="flex">
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="Enter bid amount"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                />
                <button
                  onClick={handleBid}
                  className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700"
                >
                  Bid
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;