
import React, { useState } from 'react';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';
import { AuthLayout } from './components/AuthLayout';
import { Dashboard } from './components/Dashboard';
import { Welcome } from './components/Welcome';

type AuthMode = 'welcome' | 'signin' | 'signup' | 'dashboard';

const App: React.FC = () => {
  // Set default to 'welcome' so user sees the sign up/in flow as requested
  const [mode, setMode] = useState<AuthMode>('welcome');
  // Initialize with 0, will be set to 10 on registration
  const [balance, setBalance] = useState<number>(0);
  const [user, setUser] = useState<{ name: string; phone: string; email: string } | null>(null);

  const toggleMode = () => {
    setMode(prev => prev === 'signin' ? 'signup' : 'signin');
  };

  const handleStart = () => {
    setMode('signin');
  };

  const handleLogin = (email: string) => {
    // For demo purposes, if user logs in without registering in this session, give them a default balance
    if (balance === 0) setBalance(10);
    setUser({ name: email.split('@')[0], phone: '0000000000', email });
    setMode('dashboard');
  };

  const handleRegister = (name: string, phone: string, email: string) => {
    // Grant 10 GHS bonus on registration
    setBalance(10);
    setUser({ name, phone, email });
    // Log in immediately after registration to show the bonus
    setMode('dashboard');
  };

  const handleLogout = () => {
    setMode('welcome');
    setUser(null);
    setBalance(0);
  };

  if (mode === 'welcome') {
    return <Welcome onStart={handleStart} />;
  }

  if (mode === 'dashboard') {
    return <Dashboard balance={balance} user={user} onLogout={handleLogout} setBalance={setBalance} />;
  }

  return (
    <AuthLayout mode={mode}>
      {mode === 'signin' ? (
        <SignIn onSwitch={toggleMode} onLogin={handleLogin} />
      ) : (
        <SignUp onSwitch={toggleMode} onRegister={handleRegister} />
      )}
    </AuthLayout>
  );
};

export default App;
