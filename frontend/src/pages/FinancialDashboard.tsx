import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import { useAuth } from '../hooks/useAuth';

const TRANSACTIONS_QUERY = gql`
  query Transactions($agencyId: ID!) {
    transactions(agencyId: $agencyId) {
      id
      type
      description
      amount
      currency
      status
      transactionDate
      commissionRate
      commissionAmount
      agent {
        id
        name
      }
      property {
        id
        title
      }
    }
  }
`;

const CREATE_TRANSACTION_MUTATION = gql`
  mutation CreateTransaction($input: CreateTransactionInput!) {
    createTransaction(input: $input) {
      id
      type
      amount
      status
    }
  }
`;

export default function FinancialDashboard() {
  const { user } = useAuth();
  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [transactionData, setTransactionData] = useState({
    type: 'sale',
    description: '',
    amount: '',
    commissionRate: '',
    agentId: '',
    propertyId: '',
    status: 'pending',
  });

  const { data, loading, refetch } = useQuery(TRANSACTIONS_QUERY, {
    variables: { agencyId: user?.agency.id },
    skip: !user,
  });

  const [createTransaction] = useMutation(CREATE_TRANSACTION_MUTATION, {
    onCompleted: () => {
      setTransactionData({
        type: 'sale',
        description: '',
        amount: '',
        commissionRate: '',
        agentId: '',
        propertyId: '',
        status: 'pending',
      });
      setShowTransactionForm(false);
      refetch();
    },
  });

  const handleCreateTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    createTransaction({
      variables: {
        input: {
          ...transactionData,
          amount: parseFloat(transactionData.amount),
          commissionRate: transactionData.commissionRate ? parseFloat(transactionData.commissionRate) : null,
          agencyId: user?.agency.id,
        },
      },
    });
  };

  if (loading) return <div>Loading...</div>;

  const transactions = data?.transactions || [];

  // Calculate statistics
  const totalSales = transactions
    .filter(t => t.type === 'sale' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalCommissions = transactions
    .filter(t => t.commissionAmount)
    .reduce((sum, t) => sum + (t.commissionAmount || 0), 0);

  const pendingAmount = transactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

  const agentCommissions = {};
  transactions
    .filter(t => t.agent && t.commissionAmount)
    .forEach(t => {
      if (!agentCommissions[t.agent.id]) {
        agentCommissions[t.agent.id] = {
          name: t.agent.name,
          total: 0,
        };
      }
      agentCommissions[t.agent.id].total += t.commissionAmount || 0;
    });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Financial Dashboard</h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Total Sales</p>
          <p className="text-3xl font-bold text-green-600">
            €{totalSales.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Total Commissions</p>
          <p className="text-3xl font-bold text-blue-600">
            €{totalCommissions.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Pending Payments</p>
          <p className="text-3xl font-bold text-yellow-600">
            €{pendingAmount.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Transactions</p>
          <p className="text-3xl font-bold text-purple-600">{transactions.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Transaction Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Add Transaction</h2>

            {showTransactionForm ? (
              <form onSubmit={handleCreateTransaction} className="space-y-3">
                <select
                  value={transactionData.type}
                  onChange={(e) => setTransactionData({ ...transactionData, type: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                >
                  <option value="sale">Sale</option>
                  <option value="rental">Rental</option>
                  <option value="commission">Commission</option>
                  <option value="expense">Expense</option>
                </select>

                <input
                  type="text"
                  placeholder="Description"
                  value={transactionData.description}
                  onChange={(e) => setTransactionData({ ...transactionData, description: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                  required
                />

                <input
                  type="number"
                  placeholder="Amount"
                  value={transactionData.amount}
                  onChange={(e) => setTransactionData({ ...transactionData, amount: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                  required
                />

                <input
                  type="number"
                  placeholder="Commission Rate (%)"
                  value={transactionData.commissionRate}
                  onChange={(e) => setTransactionData({ ...transactionData, commissionRate: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                />

                <select
                  value={transactionData.status}
                  onChange={(e) => setTransactionData({ ...transactionData, status: e.target.value })}
                  className="w-full border border-gray-300 rounded py-2 px-3"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTransactionForm(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setShowTransactionForm(true)}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                + New Transaction
              </button>
            )}
          </div>

          {/* Agent Commissions */}
          <div className="bg-white rounded-lg shadow p-6 mt-6">
            <h3 className="text-lg font-bold mb-4">Agent Commissions</h3>
            <div className="space-y-3">
              {Object.values(agentCommissions).length > 0 ? (
                Object.values(agentCommissions).map((agent: any) => (
                  <div key={agent.name} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <p className="font-semibold">{agent.name}</p>
                    <p className="text-green-600 font-bold">
                      €{agent.total.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No commissions yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold">Recent Transactions</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Description</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Type</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold">Amount</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold">Commission</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <p className="font-semibold">{transaction.description}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(transaction.transactionDate).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-semibold">
                          {transaction.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold">
                        €{transaction.amount.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {transaction.commissionAmount ? (
                          <p className="font-semibold text-green-600">
                            €{transaction.commissionAmount.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
                          </p>
                        ) : (
                          <p className="text-gray-400">-</p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-1 rounded text-sm font-semibold ${
                          transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                          transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
