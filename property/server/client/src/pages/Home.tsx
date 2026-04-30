import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';

interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  images: string[];
  type: string;
  status: string;
}

const Home = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000000 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, [search, type, priceRange]);

  const fetchProperties = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (type) params.append('type', type);
      params.append('minPrice', priceRange.min.toString());
      params.append('maxPrice', priceRange.max.toString());
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/properties?${params}`);
      setProperties(response.data.properties);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Find Your Dream Property</h1>
          <p className="text-xl mb-8">Discover amazing properties in your area</p>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search properties..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg text-black w-64"
              />
            </div>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="px-4 py-2 rounded-lg text-black"
            >
              <option value="">All Types</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="land">Land</option>
              <option value="commercial">Commercial</option>
            </select>
            <div className="flex items-center gap-2">
              <label className="text-sm">Price Range:</label>
              <input
                type="range"
                min="0"
                max="10000000"
                step="10000"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                className="w-32"
              />
              <input
                type="range"
                min="0"
                max="10000000"
                step="10000"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                className="w-32"
              />
              <span className="text-sm">${priceRange.min.toLocaleString()} - ${priceRange.max.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-8">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Properties</h2>
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div key={property._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <img
                  src={property.images[0] ? `${import.meta.env.VITE_API_URL}/${property.images[0]}` : '/placeholder.jpg'}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2 flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {property.location}
                  </p>
                  <p className="text-2xl font-bold text-blue-600 mb-2">${property.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-500 mb-4">{property.type}</p>
                  <Link
                    to={`/property/${property._id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;