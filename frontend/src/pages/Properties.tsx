import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { PROPERTIES_QUERY, CREATE_PROPERTY_MUTATION } from '../graphql/queries';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

export default function Properties() {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'apartment',
    price: '',
    address: '',
    city: '',
    country: '',
  });

  const { data, loading, refetch } = useQuery(PROPERTIES_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  const [createProperty] = useMutation(CREATE_PROPERTY_MUTATION, {
    onCompleted: () => {
      setShowForm(false);
      setFormData({
        title: '',
        type: 'apartment',
        price: '',
        address: '',
        city: '',
        country: '',
      });
      refetch();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createProperty({
      variables: {
        input: {
          ...formData,
          price: parseFloat(formData.price),
        },
      },
    });
  };

  if (loading) return <div>Loading...</div>;

  const properties = data?.properties || [];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Properties</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {showForm ? 'Cancel' : 'Add Property'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Create New Property</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="border border-gray-300 rounded-md py-2 px-3"
                required
              />
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="border border-gray-300 rounded-md py-2 px-3"
              >
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="land">Land</option>
                <option value="commercial">Commercial</option>
              </select>
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="border border-gray-300 rounded-md py-2 px-3"
                required
              />
              <input
                type="text"
                placeholder="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="border border-gray-300 rounded-md py-2 px-3"
                required
              />
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="border border-gray-300 rounded-md py-2 px-3"
                required
              />
              <input
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="border border-gray-300 rounded-md py-2 px-3"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Create Property
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(property => (
          <Link key={property.id} to={`/properties/${property.id}`}>
            <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
              {property.media[0] && (
                <img
                  src={property.media[0].url}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="font-semibold text-lg">{property.title}</h3>
                <p className="text-gray-600">{property.city}</p>
                <p className="text-blue-600 font-bold mt-2">
                  {property.price} {property.currency}
                </p>
                <div className="flex justify-between mt-2 text-sm text-gray-600">
                  <span>{property.bedrooms} beds</span>
                  <span>{property.bathrooms} baths</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
