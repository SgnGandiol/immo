import { useState } from 'react';
import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import { useAuth } from '../hooks/useAuth';

const UPDATE_AGENCY_DOMAIN_MUTATION = gql`
  mutation UpdateAgencyDomain($id: ID!, $domain: String, $subdomain: String) {
    updateAgencyDomain(id: $id, domain: $domain, subdomain: $subdomain) {
      id
      domain
      subdomain
      name
    }
  }
`;

export default function AgencyDomains() {
  const { user } = useAuth();
  const [domain, setDomain] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [message, setMessage] = useState('');

  const [updateDomain, { loading }] = useMutation(UPDATE_AGENCY_DOMAIN_MUTATION, {
    onCompleted: (data) => {
      setMessage('Domain updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    },
    onError: (error) => {
      setMessage(`Error: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!domain && !subdomain) {
      setMessage('Please enter either a domain or subdomain');
      return;
    }

    updateDomain({
      variables: {
        id: user?.agency.id,
        domain: domain || null,
        subdomain: subdomain || null,
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Domain Management</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-6">Configure Your Agency Website</h2>

        {message && (
          <div
            className={`mb-4 p-4 rounded-lg ${
              message.includes('Error')
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Domain (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g., myagency.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full border border-gray-300 rounded-lg py-2 px-3"
            />
            <p className="text-gray-600 text-sm mt-2">
              Point your domain's DNS CNAME record to: immosaas.com
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subdomain
            </label>
            <div className="flex items-center">
              <input
                type="text"
                placeholder="e.g., myagency"
                value={subdomain}
                onChange={(e) => setSubdomain(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg py-2 px-3"
              />
              <span className="ml-2 text-gray-600">.immosaas.com</span>
            </div>
            <p className="text-gray-600 text-sm mt-2">
              Your website will be accessible at: {subdomain || 'myagency'}.immosaas.com
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Website Preview</h3>
            <div className="space-y-2 text-sm text-blue-800">
              {subdomain && (
                <p>
                  Subdomain: <code className="bg-white px-2 py-1 rounded">
                    {subdomain}.immosaas.com
                  </code>
                </p>
              )}
              {domain && (
                <p>
                  Custom Domain: <code className="bg-white px-2 py-1 rounded">
                    {domain}
                  </code>
                </p>
              )}
              {!subdomain && !domain && (
                <p className="text-gray-600">
                  Configure a subdomain or custom domain above
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold"
          >
            {loading ? 'Updating...' : 'Update Domain'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t">
          <h3 className="text-lg font-semibold mb-4">How It Works</h3>
          <ol className="space-y-3 text-gray-700">
            <li className="flex">
              <span className="font-bold mr-3">1.</span>
              <span>Choose a subdomain (e.g., "myagency") to get a free website at myagency.immosaas.com</span>
            </li>
            <li className="flex">
              <span className="font-bold mr-3">2.</span>
              <span>Or connect your own domain by updating your DNS CNAME record</span>
            </li>
            <li className="flex">
              <span className="font-bold mr-3">3.</span>
              <span>Your agency website will automatically display your properties, branding, and contact form</span>
            </li>
            <li className="flex">
              <span className="font-bold mr-3">4.</span>
              <span>Customize colors and settings in your agency profile</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
