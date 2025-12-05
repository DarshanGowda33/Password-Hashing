import { useState } from 'react';
import { ShieldCheck, CheckCircle, XCircle } from 'lucide-react';

export default function PasswordVerifier() {
  const [password, setPassword] = useState('');
  const [storedHash, setStoredHash] = useState('');
  const [verificationResult, setVerificationResult] = useState<boolean | null>(null);

  const verifyPassword = async () => {
    if (!password || !storedHash) return;

    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    setVerificationResult(hashHex === storedHash.toLowerCase().trim());
  };

  const resetForm = () => {
    setPassword('');
    setStoredHash('');
    setVerificationResult(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-green-100 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Verify Password</h2>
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
                setVerificationResult(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && verifyPassword()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
              placeholder="Enter password to verify"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stored Hash (SHA-256)
            </label>
            <textarea
              value={storedHash}
              onChange={(e) => {
                setStoredHash(e.target.value);
                setVerificationResult(null);
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition font-mono text-sm resize-none"
              placeholder="Paste the SHA-256 hash here"
              rows={3}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={verifyPassword}
              disabled={!password || !storedHash}
              className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              Verify Password
            </button>
            <button
              onClick={resetForm}
              className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Clear
            </button>
          </div>

          {verificationResult !== null && (
            <div
              className={`p-4 rounded-lg flex items-center gap-3 ${
                verificationResult
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              {verificationResult ? (
                <>
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-800">Password Verified</p>
                    <p className="text-sm text-green-700">
                      The password matches the stored hash
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-red-800">Verification Failed</p>
                    <p className="text-sm text-red-700">
                      The password does not match the stored hash
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
