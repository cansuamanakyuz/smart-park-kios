import { useState } from 'react';
import { useKiosk } from '@/hooks/useKiosk';
import { PinPad } from '@/components/kiosk/PinPad';
import { Dashboard } from '@/components/kiosk/Dashboard';

const Index = () => {
  const { isAuthenticated, authenticate, logout, error } = useKiosk();

  if (!isAuthenticated) {
    return <PinPad onAuthenticate={authenticate} error={error} />;
  }

  return <Dashboard onLogout={logout} />;
};

export default Index;
