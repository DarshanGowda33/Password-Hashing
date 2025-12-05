import { useState, useEffect } from 'react';
import { Hash, ShieldCheck, Trash2, Calendar, BarChart3 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface PasswordHash {
  id: string;
  hash_value: string;
  created_at: string;
}

interface DashboardProps {
  onNavigate: (view: 'hash' | 'verify') => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [hashes, setHashes] = useState<PasswordHash[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { session } = useAuth();

  useEffect(() => {
    fetchHashes();
  }, []);

  const fetchHashes = async () => {
    try {
      setLoading(true);
      setError('');

      const { data, error: fetchError } = await supabase
        .from('password_hashes')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setHashes(data || []);
    } catch (err) {
      console.error('Error fetching hashes:', err);
      setError('Failed to load password hashes. Please ensure the database table is set up correctly.');
    } finally {
      setLoading(false);
    }
  };

  const deleteHash = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('password_hashes')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      setHashes(hashes.filter(h => h.id !== id));
    } catch (err) {
      console.error('Error deleting hash:', err);
      setError('Failed to delete hash');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Manage your password hashes and view statistics</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-amber-800 text-sm">{error}</p>
          <p className="text-amber-700 text-xs mt-2">
            Note: The password_hashes table needs to be created in your Supabase database.
            Please run the migration or create the table manually.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium mb-1">Total Hashes</p>
              <p className="text-3xl font-bold text-blue-800">{hashes.length}</p>
            </div>
            <div className="p-3 bg-blue-200 rounded-lg">
              <BarChart3 className="w-8 h-8 text-blue-700" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium mb-1">Latest Hash</p>
              <p className="text-sm font-medium text-green-800">
                {hashes.length > 0 ? formatDate(hashes[0].created_at).split(',')[0] : 'N/A'}
              </p>
            </div>
            <div className="p-3 bg-green-200 rounded-lg">
              <Calendar className="w-8 h-8 text-green-700" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-cyan-600 font-medium mb-1">Security Level</p>
              <p className="text-sm font-medium text-cyan-800">SHA-256</p>
            </div>
            <div className="p-3 bg-cyan-200 rounded-lg">
              <ShieldCheck className="w-8 h-8 text-cyan-700" />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 flex gap-4">
        <button
          onClick={() => onNavigate('hash')}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          <Hash className="w-5 h-5" />
          Hash New Password
        </button>
        <button
          onClick={() => onNavigate('verify')}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
        >
          <ShieldCheck className="w-5 h-5" />
          Verify Password
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Password Hash History</h2>
        </div>

        {hashes.length === 0 ? (
          <div className="p-12 text-center">
            <Hash className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-2">No password hashes yet</p>
            <p className="text-gray-400 text-sm mb-6">
              Start by hashing your first password
            </p>
            <button
              onClick={() => onNavigate('hash')}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Hash Password
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hash Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created At
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {hashes.map((hash) => (
                  <tr key={hash.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <code className="text-sm font-mono text-gray-800 break-all">
                        {hash.hash_value}
                      </code>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {formatDate(hash.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button
                        onClick={() => deleteHash(hash.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete hash"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
