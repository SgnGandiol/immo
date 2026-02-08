import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import { useAuth } from '../hooks/useAuth';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const VISITS_QUERY = gql`
  query Visits($agencyId: ID!) {
    visits(agencyId: $agencyId) {
      id
      scheduledAt
      status
      notes
      rating
      property {
        id
        title
        address
      }
      lead {
        id
        firstName
        lastName
        email
        phone
      }
      agent {
        id
        name
      }
    }
  }
`;

const SCHEDULE_VISIT_MUTATION = gql`
  mutation ScheduleVisit($input: ScheduleVisitInput!) {
    scheduleVisit(input: $input) {
      id
      scheduledAt
      status
    }
  }
`;

export default function VisitsManagement() {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [scheduleData, setScheduleData] = useState({
    propertyId: '',
    leadId: '',
    scheduledAt: '',
    notes: '',
  });

  const { data, loading, refetch } = useQuery(VISITS_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  const [scheduleVisit] = useMutation(SCHEDULE_VISIT_MUTATION, {
    onCompleted: () => {
      setScheduleData({ propertyId: '', leadId: '', scheduledAt: '', notes: '' });
      setShowScheduleForm(false);
      refetch();
    },
  });

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    scheduleVisit({
      variables: {
        input: {
          ...scheduleData,
          agentId: user?.id,
        },
      },
    });
  };

  if (loading) return <div>Loading...</div>;

  const visits = data?.visits || [];
  const selectedDateVisits = visits.filter(v => {
    const visitDate = new Date(v.scheduledAt).toDateString();
    return visitDate === selectedDate.toDateString();
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'no-show':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Visits Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-4">
            <Calendar
              value={selectedDate}
              onChange={setSelectedDate}
              className="w-full"
            />
            <button
              onClick={() => setShowScheduleForm(!showScheduleForm)}
              className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              + Schedule Visit
            </button>

            {showScheduleForm && (
              <form onSubmit={handleScheduleVisit} className="mt-4 p-4 bg-gray-50 rounded space-y-3">
                <input
                  type="text"
                  placeholder="Property ID"
                  value={scheduleData.propertyId}
                  onChange={(e) => setScheduleData({ ...scheduleData, propertyId: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                  required
                />
                <input
                  type="text"
                  placeholder="Lead ID"
                  value={scheduleData.leadId}
                  onChange={(e) => setScheduleData({ ...scheduleData, leadId: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                  required
                />
                <input
                  type="datetime-local"
                  value={scheduleData.scheduledAt}
                  onChange={(e) => setScheduleData({ ...scheduleData, scheduledAt: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                  required
                />
                <textarea
                  placeholder="Notes"
                  value={scheduleData.notes}
                  onChange={(e) => setScheduleData({ ...scheduleData, notes: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                  rows={2}
                />
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                >
                  Schedule
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Visits List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold">
                Visits for {selectedDate.toLocaleDateString()}
              </h2>
            </div>

            <div className="divide-y">
              {selectedDateVisits.length > 0 ? (
                selectedDateVisits.map((visit) => (
                  <div key={visit.id} className="p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-lg">{visit.property.title}</p>
                        <p className="text-gray-600">{visit.property.address}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(visit.status)}`}>
                        {visit.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                      <div>
                        <p className="text-gray-600">Client</p>
                        <p className="font-semibold">{visit.lead.firstName} {visit.lead.lastName}</p>
                        <p className="text-gray-600">{visit.lead.phone}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Agent</p>
                        <p className="font-semibold">{visit.agent.name}</p>
                      </div>
                    </div>

                    {visit.notes && (
                      <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                        <p className="text-gray-700">{visit.notes}</p>
                      </div>
                    )}

                    {visit.rating && (
                      <div className="mt-3">
                        <p className="text-yellow-500">
                          {'⭐'.repeat(visit.rating)}
                        </p>
                      </div>
                    )}

                    <div className="mt-3 flex gap-2">
                      <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200">
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200">
                        Complete
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200">
                        Cancel
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-500">
                  No visits scheduled for this date
                </div>
              )}
            </div>
          </div>

          {/* All Upcoming Visits */}
          <div className="bg-white rounded-lg shadow mt-8">
            <div className="p-4 border-b">
              <h3 className="text-lg font-bold">All Upcoming Visits</h3>
            </div>

            <div className="divide-y max-h-96 overflow-y-auto">
              {visits
                .filter(v => new Date(v.scheduledAt) >= new Date())
                .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
                .map((visit) => (
                  <div key={visit.id} className="p-3 hover:bg-gray-50 text-sm">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-semibold">{visit.property.title}</p>
                        <p className="text-gray-600">
                          {new Date(visit.scheduledAt).toLocaleString()}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(visit.status)}`}>
                        {visit.status}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
