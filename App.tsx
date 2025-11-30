import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { ViewState } from './types';

function App() {
  // Simple state-based routing for this demo
  const [view, setView] = useState<ViewState>(ViewState.LANDING);

  return (
    <>
      {view === ViewState.LANDING && (
        <LandingPage onLogin={() => setView(ViewState.DASHBOARD)} />
      )}
      {view === ViewState.DASHBOARD && (
        <Dashboard onLogout={() => setView(ViewState.LANDING)} />
      )}
    </>
  );
}

export default App;