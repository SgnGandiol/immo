import { useQuery } from '@apollo/client';
import { LEADS_QUERY } from '../graphql/queries';
import { useAuth } from '../hooks/useAuth';

export default function Leads() {
  const { user } = useAuth();
  const { data, loading } = useQuery(LEADS_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  if (loading) return <div>Loading...</div>;

  const leads = data?.leads || [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Leads</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id} className="border-t">
                <td className="px-6 py-4">{lead.firstName} {lead.lastName}</td>
                <td className="px-6 py-4">{lead.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-sm ${
                    lead.status === 'new' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4">{new Date(lead.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
