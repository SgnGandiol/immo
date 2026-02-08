import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">ImmoSaaS</h1>
          <p className="text-xl mb-8">
            Manage your real estate properties and leads with ease
          </p>
          {!user && (
            <div className="space-x-4">
              <Link
                to="/login"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🏠</div>
            <h2 className="text-2xl font-semibold mb-4">Manage Properties</h2>
            <p className="text-gray-600">
              Easily create, edit, and manage your real estate listings with photos and detailed information.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-2xl font-semibold mb-4">Track Leads</h2>
            <p className="text-gray-600">
              Keep track of potential buyers and sellers, manage communications, and close deals faster.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-2xl font-semibold mb-4">Analytics</h2>
            <p className="text-gray-600">
              Get insights into your property performance and lead conversion rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
