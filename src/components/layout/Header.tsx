import React from 'react';
import { Briefcase } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Briefcase className="w-8 h-8 text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">JobTracker Dashboard</h1>
          <p className="text-gray-600 mt-1">Gerencie suas candidaturas e acompanhe o mercado</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
