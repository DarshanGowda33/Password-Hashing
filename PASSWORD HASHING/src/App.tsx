import { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import PasswordHasher from './components/PasswordHasher';
import PasswordVerifier from './components/PasswordVerifier';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

type View = 'home' | 'login' | 'register' | 'dashboard' | 'hash' | 'verify';

function App() {
  const [activeView, setActiveView] = useState<View>('home');
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const handleNavigate = (view: View) => {
    if (!session && (view === 'dashboard' || view === 'hash' || view === 'verify')) {
      setActiveView('login');
      return;
    }
    setActiveView(view);
  };

  const renderContent = () => {
    if (activeView === 'login' && !session) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center px-4">
          <Login onSwitchToRegister={() => setActiveView('register')} />
        </div>
      );
    }

    if (activeView === 'register' && !session) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center px-4">
          <Register onSwitchToLogin={() => setActiveView('login')} />
        </div>
      );
    }

    if (activeView === 'home' || (!session && activeView !== 'login' && activeView !== 'register')) {
      return <Home />;
    }

    if (!session) {
      return <Home />;
    }

    if (activeView === 'dashboard') {
      return <Dashboard onNavigate={handleNavigate} />;
    }

    if (activeView === 'hash') {
      return (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <PasswordHasher />
        </div>
      );
    }

    if (activeView === 'verify') {
      return (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <PasswordVerifier />
        </div>
      );
    }

    return <Home />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col">
      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <div className="flex-1">
        {renderContent()}
      </div>

      <Footer />
    </div>
  );
}

export default App;
