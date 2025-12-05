import { Link } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  activeView: 'home' | 'login' | 'register' | 'dashboard' | 'hash' | 'verify';
  onNavigate: (view: 'home' | 'login' | 'register' | 'dashboard' | 'hash' | 'verify') => void;
}

export default function Navbar({ activeView, onNavigate }: NavbarProps) {
  const { session, signOut } = useAuth();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg">
              <Link className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">Password Security</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`font-medium transition ${
                activeView === 'home'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Home
            </button>

            {session ? (
              <>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`font-medium transition ${
                    activeView === 'dashboard'
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Dashboard
                </button>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{session.user.email}</span>
                  <button
                    onClick={() => signOut()}
                    className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-medium"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigate('login')}
                  className={`font-medium transition ${
                    activeView === 'login'
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => onNavigate('register')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
