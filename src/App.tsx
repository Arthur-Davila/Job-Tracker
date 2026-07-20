import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import SearchPage from './components/pages/SearchPage';
import './index.css';

function App() {
  const [activePage, setActivePage] = useState('search');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      
      <div className="p-6">
        {activePage === 'search' && <SearchPage />}
        {activePage === 'dashboard' && (
          <div className="flex items-center justify-center h-screen">
            <h2 className="text-2xl font-bold text-slate-700">Dashboard</h2>
          </div>
        )}
        {activePage === 'applications' && (
          <div className="flex items-center justify-center h-screen">
            <h2 className="text-2xl font-bold text-slate-700">Minhas Candidaturas</h2>
          </div>
        )}
        {activePage === 'analytics' && (
          <div className="flex items-center justify-center h-screen">
            <h2 className="text-2xl font-bold text-slate-700">Análises</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
