import { useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';
import { useState } from 'react';
import { useAgency } from '../hooks/useAgency';
import ContactForm from '../components/ContactForm';

const PUBLIC_PROPERTY_QUERY = gql`
  query PublicProperty($id: ID!) {
    publicProperty(id: $id) {
      id
      title
      description
      price
      currency
      address
      city
      country
      bedrooms
      bathrooms
      livingArea
      landArea
      type
      features
      amenities
      media {
        id
        url
        title
      }
      agency {
        id
        name
        phone
        email
      }
    }
  }
`;

export default function PublicPropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const { agency } = useAgency();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data, loading } = useQuery(PUBLIC_PROPERTY_QUERY, {
    variables: { id },
  });

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  const property = data?.publicProperty;

  if (!property) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl text-gray-600">Property not found</p>
      </div>
    );
  }

  const primaryColor = agency?.settings?.primaryColor || '#3B82F6';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="mb-8">
            <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden mb-4">
              {property.media && property.media.length > 0 ? (
                <img
                  src={property.media[selectedImage].url}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No image
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {property.media && property.media.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {property.media.map((image: any, index: number) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 h-20 w-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index
                        ? 'border-blue-500'
                        : 'border-gray-300'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={`Thumbnail ${index}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Property Details */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {property.title}
                </h1>
                <p className="text-gray-600 text-lg">
                  {property.address}, {property.city}, {property.country}
                </p>
              </div>
              <div className="text-right">
                <div
                  className="text-4xl font-bold"
                  style={{ color: primaryColor }}
                >
                  {property.price.toLocaleString()} {property.currency}
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 py-8 border-t border-b">
              {property.bedrooms && (
                <div className="text-center">
                  <div className="text-2xl font-bold">{property.bedrooms}</div>
                  <div className="text-gray-600">Bedrooms</div>
                </div>
              )}
              {property.bathrooms && (
                <div className="text-center">
                  <div className="text-2xl font-bold">{property.bathrooms}</div>
                  <div className="text-gray-600">Bathrooms</div>
                </div>
              )}
              {property.livingArea && (
                <div className="text-center">
                  <div className="text-2xl font-bold">{property.livingArea}</div>
                  <div className="text-gray-600">Living Area (m²)</div>
                </div>
              )}
              {property.landArea && (
                <div className="text-center">
                  <div className="text-2xl font-bold">{property.landArea}</div>
                  <div className="text-gray-600">Land Area (m²)</div>
                </div>
              )}
            </div>

            {/* Description */}
            {property.description && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {property.description}
                </p>
              </div>
            )}

            {/* Features */}
            {property.features && property.features.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Features</h2>
                <ul className="grid grid-cols-2 gap-2">
                  {property.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <span className="mr-2">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Amenities</h2>
                <ul className="grid grid-cols-2 gap-2">
                  {property.amenities.map((amenity: string, index: number) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <span className="mr-2">★</span> {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Contact Form */}
          <ContactForm
            agencyId={property.agency.id}
            propertyId={property.id}
            primaryColor={primaryColor}
          />

          {/* Agent Info */}
          <div className="bg-white rounded-lg shadow p-6 mt-8">
            <h3 className="text-xl font-bold mb-4">Agent Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-gray-600 text-sm">Agency</p>
                <p className="font-semibold">{property.agency.name}</p>
              </div>
              {property.agency.phone && (
                <div>
                  <p className="text-gray-600 text-sm">Phone</p>
                  <a
                    href={`tel:${property.agency.phone}`}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    {property.agency.phone}
                  </a>
                </div>
              )}
              {property.agency.email && (
                <div>
                  <p className="text-gray-600 text-sm">Email</p>
                  <a
                    href={`mailto:${property.agency.email}`}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    {property.agency.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
