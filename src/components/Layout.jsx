import { auth } from '../config/firebase.js';
import { signOut } from 'firebase/auth';
import { useAuth } from './AuthProvider.jsx';
import { FaRocket, FaList, FaSignOutAlt } from 'react-icons/fa';

const Layout = ({ children, currentPage, setCurrentPage }) => {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // App.jsx will automatically redirect to AuthForm
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-blue-700">PitchCraft 🛠️</h1>
          
          <div className="flex space-x-6 items-center">
            {user && (
              <>
                <button
                  onClick={() => setCurrentPage('create')}
                  className={`flex items-center space-x-1 p-2 rounded-lg transition ${
                    currentPage === 'create' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FaRocket />
                  <span>New Pitch</span>
                </button>
                
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className={`flex items-center space-x-1 p-2 rounded-lg transition ${
                    currentPage === 'dashboard' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FaList />
                  <span>Dashboard</span>
                </button>

                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 p-2 transition">
                  <FaSignOutAlt className="inline-block mr-1" /> Logout
                </button>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;