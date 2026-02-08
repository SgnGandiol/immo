import { useState } from 'react';
import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';
import { useAgency } from '../hooks/useAgency';
import PropertyCard from '../components/PropertyCard';
import ContactForm from '../components/ContactForm';

const PUBLIC_PROPERTIES_QUERY = gql`
  query PublicProperties($agencyId: ID, $status: String) {
    publicProperties(agencyId: $agencyId, status: $status) {
      id
      title
      price
      currency
      address
      city
      type
      bedrooms
      bathrooms
      media {
        id
        url
      }
    }
  }
`;

export default function PublicHome() {
  const { agency, loading: agencyLoading } = useAgency();
  const [selectedType, setSelectedType] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const { data: propertiesData, loading: propertiesLoading } = useQuery(
    PUBLIC_PROPERTIES_QUERY,
    {
      variables: {
        agencyId: agency?.id,
        status: 'available',
      },
      skip: !agency,
    }
  );

  if (agencyLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!agency) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl text-gray-600">Agency not found</p>
      </div>
    );
  }

  const properties = propertiesData?.publicProperties || [];
  const settings = agency.settings || {};
  const primaryColor = settings.primaryColor || '#3B82F6';
  const secondaryColor = settings.secondaryColor || '#1F2937';

  return (
    <div>
      {/* Header */}
      <header
        className="text-white py-8"
        style={{ backgroundColor: primaryColor }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {agency.logo && (
                <img
                  src={agency.logo}
                  alt={agency.name}
                  className="h-12 w-auto"
                />
              )}
              <div>
                <h1 className="text-4xl font-bold">{agency.name}</h1>
                <p className="text-lg opacity-90">{agency.city}, {agency.country}</p>
              </div>
            </div>
            <div className="text-right">
              {agency.phone && <p className="text-lg">{agency.phone}</p>}
              {agency.email && <p className="text-lg">{agency.email}</p>}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Find Your Perfect Property</h2>
          
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-2 px-3"
              >
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="land">Land</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City
              </label>
              <input
                type="text"
                placeholder="Enter city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-2 px-3"
              />
            </div>
            <div className="flex items-end">
              <button
                style={{ backgroundColor: primaryColor }}
                className="w-full text-white py-2 rounded-lg hover:opacity-90"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Available Properties</h2>
        
        {propertiesLoading ? (
          <div className="text-center py-8">Loading properties...</div>
        ) : properties.length === 0 ? (
          <div className="text-center py-8 text-gray-600">
            No properties available at the moment
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                primaryColor={primaryColor}
              />
            ))}
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                {agency.address && (
                  <p>
                    <strong>Address:</strong> {agency.address}, {agency.city}
                  </p>
                )}
                {agency.phone && (
                  <p>
                    <strong>Phone:</strong> {agency.phone}
                  </p>
                )}
                {agency.email && (
                  <p>
                    <strong>Email:</strong> {agency.email}
                  </p>
                )}
                {agency.website && (
                  <p>
                    <strong>Website:</strong>{' '}
                    <a
                      href={agency.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {agency.website}
                    </a>
                  </p>
                )}
              </div>
            </div>
            <ContactForm agencyId={agency.id} primaryColor={primaryColor} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="text-white py-8"
        style={{ backgroundColor: secondaryColor }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} {agency.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
