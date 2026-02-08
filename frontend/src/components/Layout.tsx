import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useAgency } from '../hooks/useAgency';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const { agency } = useAgency();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const primaryColor = agency?.settings?.primaryColor || '#3B82F6';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow" style={{ borderBottomColor: primaryColor, borderBottomWidth: '3px' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              {agency?.logo ? (
                <Link to="/">
                  <img src={agency.logo} alt={agency.name} className="h-8 w-auto" />
                </Link>
              ) : (
                <Link to="/" className="text-2xl font-bold" style={{ color: primaryColor }}>
                  {agency?.name || 'ImmoSaaS'}
                </Link>
              )}
            </div>

            {/* Navigation Links */}
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  {/* Admin Navigation */}
                  <Link
                    to="/dashboard"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/properties"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Properties
                  </Link>
                  <Link
                    to="/leads"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Leads
                  </Link>
                  <Link
                    to="/domains"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Domains
                  </Link>
                  <Link
                    to="/settings"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Settings
                  </Link>

                  {/* User Menu */}
                  <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
                    <span className="text-gray-700 text-sm">{user.name}</span>
                    <button
                      onClick={handleLogout}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Public Navigation */}
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    style={{ backgroundColor: primaryColor }}
                    className="text-white px-4 py-2 rounded text-sm font-medium hover:opacity-90"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          {agency && (
            <div className="mb-4">
              <p className="font-semibold">{agency.name}</p>
              {agency.email && <p className="text-gray-400">{agency.email}</p>}
              {agency.phone && <p className="text-gray-400">{agency.phone}</p>}
            </div>
          )}
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} ImmoSaaS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
