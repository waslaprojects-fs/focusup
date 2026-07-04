import { Outlet, Navigate } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { useApp } from '../context/AppContext';

export function AppLayout() {
  const { state, loading } = useApp();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>טוען את FocusUp...</p>
      </div>
    );
  }

  if (!state?.user.onboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="app-layout">
      <main className="app-main">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
