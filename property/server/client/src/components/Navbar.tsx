import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Home, User, Plus, Settings } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            PropertyManager
          </Link>
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-blue-600">
              <Home size={20} />
              <span>Home</span>
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-blue-600">
                  <User size={20} />
                  <span>Dashboard</span>
                </Link>
                <Link to="/add-property" className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-blue-600">
                  <Plus size={20} />
                  <span>Add Property</span>
                </Link>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-blue-600">
                    <Settings size={20} />
                    <span>Admin</span>
                  </Link>
                )}
                <button onClick={handleLogout} className="text-gray-700 dark:text-gray-300 hover:text-red-600">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
                  Login
                </Link>
                <Link to="/register" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
                  Register
                </Link>
              </>
            )}
            <button onClick={toggleTheme} className="text-gray-700 dark:text-gray-300">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;