import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import { useAuth } from '../hooks/useAuth';

const LEADS_WITH_ACTIVITIES_QUERY = gql`
  query LeadsWithActivities($agencyId: ID!) {
    leads(agencyId: $agencyId) {
      id
      firstName
      lastName
      email
      phone
      status
      temperature
      rating
      source
      createdAt
      activities {
        id
        type
        title
        description
        activityDate
      }
      visits {
        id
        scheduledAt
        status
      }
    }
  }
`;

const ADD_ACTIVITY_MUTATION = gql`
  mutation AddActivity($input: AddActivityInput!) {
    addLeadActivity(input: $input) {
      id
      type
      title
      description
    }
  }
`;

export default function LeadCRM() {
  const { user } = useAuth();
  const [selectedLead, setSelectedLead] = useState(null);
  const [filterTemperature, setFilterTemperature] = useState('');
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [activityData, setActivityData] = useState({
    type: 'note',
    title: '',
    description: '',
  });

  const { data, loading, refetch } = useQuery(LEADS_WITH_ACTIVITIES_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  const [addActivity] = useMutation(ADD_ACTIVITY_MUTATION, {
    onCompleted: () => {
      setActivityData({ type: 'note', title: '', description: '' });
      setShowActivityForm(false);
      refetch();
    },
  });

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    addActivity({
      variables: {
        input: {
          leadId: selectedLead.id,
          ...activityData,
        },
      },
    });
  };

  if (loading) return <div>Loading...</div>;

  const leads = data?.leads || [];
  const filteredLeads = filterTemperature
    ? leads.filter(l => l.temperature === filterTemperature)
    : leads;

  const getTemperatureColor = (temp: string) => {
    switch (temp) {
      case 'hot':
        return 'bg-red-100 text-red-800';
      case 'warm':
        return 'bg-yellow-100 text-yellow-800';
      case 'cold':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Leads List */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-xl font-bold mb-4">Leads ({filteredLeads.length})</h2>
            <select
              value={filterTemperature}
              onChange={(e) => setFilterTemperature(e.target.value)}
              className="w-full border border-gray-300 rounded py-2 px-3"
            >
              <option value="">All Temperatures</option>
              <option value="hot">🔥 Hot</option>
              <option value="warm">🌡️ Warm</option>
              <option value="cold">❄️ Cold</option>
            </select>
          </div>

          <div className="overflow-y-auto max-h-96">
            {filteredLeads.map((lead) => (
              <button
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`w-full text-left p-4 border-b hover:bg-gray-50 ${
                  selectedLead?.id === lead.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">
                      {lead.firstName} {lead.lastName}
                    </p>
                    <p className="text-sm text-gray-600">{lead.email}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getTemperatureColor(lead.temperature)}`}>
                    {lead.temperature || 'new'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lead Details */}
      <div className="lg:col-span-2">
        {selectedLead ? (
          <div className="space-y-4">
            {/* Lead Info Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">
                    {selectedLead.firstName} {selectedLead.lastName}
                  </h3>
                  <p className="text-gray-600">{selectedLead.email}</p>
                  <p className="text-gray-600">{selectedLead.phone}</p>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold mb-2 ${getTemperatureColor(selectedLead.temperature)}`}>
                    {selectedLead.temperature || 'new'}
                  </div>
                  {selectedLead.rating && (
                    <div className="text-yellow-500">
                      {'⭐'.repeat(selectedLead.rating)}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-semibold capitalize">{selectedLead.status}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Source</p>
                  <p className="font-semibold capitalize">{selectedLead.source}</p>
                </div>
              </div>
            </div>

            {/* Activities Timeline */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-bold">Activities</h4>
                <button
                  onClick={() => setShowActivityForm(!showActivityForm)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  + Add Activity
                </button>
              </div>

              {showActivityForm && (
                <form onSubmit={handleAddActivity} className="mb-4 p-4 bg-gray-50 rounded">
                  <select
                    value={activityData.type}
                    onChange={(e) => setActivityData({ ...activityData, type: e.target.value })}
                    className="w-full border border-gray-300 rounded py-2 px-3 mb-3"
                  >
                    <option value="note">📝 Note</option>
                    <option value="call">☎️ Call</option>
                    <option value="email">📧 Email</option>
                    <option value="sms">💬 SMS</option>
                    <option value="meeting">👥 Meeting</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Activity title"
                    value={activityData.title}
                    onChange={(e) => setActivityData({ ...activityData, title: e.target.value })}
                    className="w-full border border-gray-300 rounded py-2 px-3 mb-3"
                    required
                  />

                  <textarea
                    placeholder="Description"
                    value={activityData.description}
                    onChange={(e) => setActivityData({ ...activityData, description: e.target.value })}
                    className="w-full border border-gray-300 rounded py-2 px-3 mb-3"
                    rows={3}
                  />

                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                  >
                    Save Activity
                  </button>
                </form>
              )}

              <div className="space-y-3">
                {selectedLead.activities && selectedLead.activities.length > 0 ? (
                  selectedLead.activities.map((activity) => (
                    <div key={activity.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex justify-between">
                        <p className="font-semibold">{activity.title}</p>
                        <span className="text-xs text-gray-500">
                          {new Date(activity.activityDate).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <span className="inline-block mt-1 px-2 py-1 bg-gray-100 rounded text-xs">
                        {activity.type}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No activities yet</p>
                )}
              </div>
            </div>

            {/* Visits */}
            {selectedLead.visits && selectedLead.visits.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h4 className="text-lg font-bold mb-4">Scheduled Visits</h4>
                <div className="space-y-2">
                  {selectedLead.visits.map((visit) => (
                    <div key={visit.id} className="p-3 bg-gray-50 rounded">
                      <p className="font-semibold">
                        {new Date(visit.scheduledAt).toLocaleString()}
                      </p>
                      <span className={`inline-block mt-1 px-2 py-1 rounded text-xs font-semibold ${
                        visit.status === 'completed' ? 'bg-green-100 text-green-800' :
                        visit.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {visit.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg">Select a lead to view details</p>
          </div>
        )}
      </div>
    </div>
  );
}
