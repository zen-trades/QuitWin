import { useState, useCallback } from 'react';
import { getUser } from './utils/storage';
import Onboarding from './screens/Onboarding';
import Dashboard from './screens/Dashboard';
import CravingSOS from './screens/CravingSOS';
import Stats from './screens/Stats';
import Paywall from './screens/Paywall';
import Relapse from './screens/Relapse';

export default function App() {
  const [user, setUser] = useState(() => getUser());
  const [screen, setScreen] = useState(() => (getUser() ? 'dashboard' : 'onboarding'));

  const navigate = useCallback((next) => setScreen(next), []);

  const onOnboardingComplete = useCallback((newUser) => {
    setUser(newUser);
    setScreen('dashboard');
  }, []);

  const refreshUser = useCallback(() => {
    setUser(getUser());
  }, []);

  return (
    <div className="app-shell">
      {screen === 'onboarding' && (
        <Onboarding onComplete={onOnboardingComplete} />
      )}
      {screen === 'dashboard' && user && (
        <Dashboard user={user} navigate={navigate} refreshUser={refreshUser} />
      )}
      {screen === 'sos' && user && (
        <CravingSOS user={user} navigate={navigate} refreshUser={refreshUser} />
      )}
      {screen === 'stats' && user && (
        <Stats user={user} navigate={navigate} />
      )}
      {screen === 'paywall' && user && (
        <Paywall user={user} navigate={navigate} refreshUser={refreshUser} />
      )}
      {screen === 'relapse' && user && (
        <Relapse user={user} navigate={navigate} refreshUser={refreshUser} />
      )}
    </div>
  );
}
