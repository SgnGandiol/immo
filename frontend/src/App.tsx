import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { client } from './apolloClient';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import PublicHome from './pages/PublicHome';
import PublicPropertyDetail from './pages/PublicPropertyDetail';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';

// Admin pages
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Leads from './pages/Leads';
import Settings from './pages/Settings';
import AgencyDomains from './pages/AgencyDomains';

function App() {
  return (
    <ApolloProvider client={client}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout><PublicHome /></Layout>} />
          <Route path="/property/:id" element={<Layout><PublicPropertyDetail /></Layout>} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Admin Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout><Dashboard /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/properties"
            element={
              <ProtectedRoute>
                <Layout><Properties /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/leads"
            element={
              <ProtectedRoute>
                <Layout><Leads /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Layout><Settings /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/domains"
            element={
              <ProtectedRoute>
                <Layout><AgencyDomains /></Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </ApolloProvider>
  );
}

export default App;
