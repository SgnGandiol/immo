import { useQuery } from '@apollo/client';
import { PROPERTIES_QUERY, LEADS_QUERY } from '../graphql/queries';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();
  const { data: propertiesData, loading: propertiesLoading } = useQuery(PROPERTIES_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  const { data: leadsData, loading: leadsLoading } = useQuery(LEADS_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  if (propertiesLoading || leadsLoading) {
    return <div>Loading...</div>;
  }

  const properties = propertiesData?.properties || [];
  const leads = leadsData?.leads || [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700">Total Properties</h3>
          <p className="text-4xl font-bold text-blue-600">{properties.length}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700">Total Leads</h3>
          <p className="text-4xl font-bold text-green-600">{leads.length}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700">New Leads</h3>
          <p className="text-4xl font-bold text-yellow-600">
            {leads.filter(l => l.status === 'new').length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Properties</h2>
          <div className="space-y-4">
            {properties.slice(0, 5).map(property => (
              <div key={property.id} className="border-b pb-4">
                <h3 className="font-semibold">{property.title}</h3>
                <p className="text-gray-600">{property.city} - {property.price} {property.currency}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Leads</h2>
          <div className="space-y-4">
            {leads.slice(0, 5).map(lead => (
              <div key={lead.id} className="border-b pb-4">
                <h3 className="font-semibold">{lead.firstName} {lead.lastName}</h3>
                <p className="text-gray-600">{lead.email}</p>
                <span className={`inline-block mt-2 px-2 py-1 rounded text-sm ${
                  lead.status === 'new' ? 'bg-yellow-100 text-yellow-800' :
                  lead.status === 'contacted' ? 'bg-blue-100 text-blue-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
