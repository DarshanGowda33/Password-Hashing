import { useState } from 'react';
import { Lock, Copy, Check, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function PasswordHasher() {
  const [password, setPassword] = useState('');
  const [hash, setHash] = useState('');
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { session } = useAuth();

  const hashPassword = async () => {
    if (!password) return;

    try {
      setError('');
      setSuccess('');

      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      setHash(hashHex);

      if (session) {
        setSaving(true);
        const { error: saveError } = await supabase
          .from('password_hashes')
          .insert({
            user_id: session.user.id,
            hash_value: hashHex
          });

        if (saveError) {
          console.error('Error saving hash:', saveError);
          setError('Hash generated but could not be saved to database');
        } else {
          setSuccess('Hash generated and saved successfully');
        }
        setSaving(false);
      }
    } catch (err) {
      console.error('Error hashing password:', err);
      setError('Failed to generate hash');
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setPassword('');
    setHash('');
    setError('');
    setSuccess('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Lock className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Hash Password</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
                setSuccess('');
              }}
              onKeyDown={(e) => e.key === 'Enter' && hashPassword()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Enter your password"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={hashPassword}
              disabled={!password || saving}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              {saving ? 'Saving...' : 'Generate Hash'}
            </button>
            {hash && (
              <button
                onClick={resetForm}
                className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
              >
                Clear
              </button>
            )}
          </div>

          {error && (
            <div className="flex gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-700">{error}</p>
            </div>
          )}

          {success && (
            <div className="flex gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-700">{success}</p>
            </div>
          )}

          {hash && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                SHA-256 Hash
              </label>
              <div className="relative">
                <div className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm break-all">
                  {hash}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="absolute top-2 right-2 p-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-600" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
