import React, { useState } from 'react';
import { Building, Search, Filter, X } from 'lucide-react';
import type { Job } from '../../types';

interface JobsTableProps {
  jobs: Job[];
}

const statusColors = {
  waiting: 'bg-amber-100 text-amber-800 border-amber-200',
  todo: 'bg-blue-100 text-blue-800 border-blue-200',
  approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  interview: 'bg-purple-100 text-purple-800 border-purple-200'
};

const statusLabels = {
  waiting: 'Espera',
  todo: 'Para Fazer',
  approved: 'Aprovados',
  interview: 'Entrevista'
};

const statusIcons = {
  waiting: '⏳',
  todo: '📋',
  approved: '✅',
  interview: '🎯'
};

const JobsTable: React.FC<JobsTableProps> = ({ jobs }) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredJobs = jobs.filter(job => {
    const matchStatus = selectedStatus === 'all' || job.status === selectedStatus;
    const matchSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       job.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statusOptions = [
    { key: 'all', label: 'Todas', color: 'bg-slate-100 text-slate-700' },
    { key: 'waiting', label: 'Espera', color: 'bg-amber-100 text-amber-700' },
    { key: 'todo', label: 'Para Fazer', color: 'bg-blue-100 text-blue-700' },
    { key: 'approved', label: 'Aprovados', color: 'bg-emerald-100 text-emerald-700' },
    { key: 'interview', label: 'Entrevista', color: 'bg-purple-100 text-purple-700' }
  ];

  const clearFilters = () => {
    setSelectedStatus('all');
    setSearchTerm('');
  };

  return (
    <div className="glass-effect rounded-2xl p-6 border border-indigo-100/50 shadow-xl shadow-indigo-500/5 card-hover animate-slide-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <Building className="w-5 h-5 text-indigo-500" />
            Lista de Vagas
            <span className="text-sm font-normal text-slate-500 ml-2 bg-slate-100 px-3 py-1 rounded-full">
              {filteredJobs.length} vagas
            </span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">Gerencie todas as suas candidaturas</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar vaga, empresa ou local..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all backdrop-blur-sm"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <div className="relative flex items-center gap-1 bg-white/80 border border-slate-200 rounded-xl p-1">
              <Filter className="w-4 h-4 text-slate-400 ml-2" />
              {statusOptions.map(({ key, label, color }) => (
                <button
                  key={key}
                  onClick={() => setSelectedStatus(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    selectedStatus === key 
                      ? `${color} shadow-sm scale-95` 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
              {selectedStatus !== 'all' && (
                <button
                  onClick={clearFilters}
                  className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200/50">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-200">
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Vaga</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Empresa</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Localização</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Nível</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">Requisitos</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-500">
                  <div className="flex flex-col items-center gap-2">
                    <Search className="w-12 h-12 text-slate-300" />
                    <p className="font-medium">Nenhuma vaga encontrada</p>
                    <p className="text-sm">Tente ajustar os filtros de busca</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredJobs.map((job, index) => (
                <tr 
                  key={job.id} 
                  className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="py-3.5 px-4">
                    <div>
                      <p className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                        {job.title}
                      </p>
                      {job.salary && (
                        <p className="text-xs font-medium text-emerald-600 mt-0.5">
                          💰 {job.salary}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-sm font-medium text-slate-700">{job.company}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-sm text-slate-600 flex items-center gap-1">
                      📍 {job.location}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-block px-3 py-1 rounded-lg text-xs font-medium ${
                      job.level === 'estagio' 
                        ? 'bg-purple-50 text-purple-700 border border-purple-200' 
                        : job.level === 'junior'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : job.level === 'pleno'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {job.level === 'estagio' ? '🎓 Estágio' : 
                       job.level === 'junior' ? '🚀 Júnior' :
                       job.level === 'pleno' ? '💪 Pleno' : '⭐ Sênior'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${statusColors[job.status]}`}>
                      <span>{statusIcons[job.status]}</span>
                      {statusLabels[job.status]}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      {job.requirements.slice(0, 3).map((req, idx) => (
                        <span key={idx} className="inline-block px-2.5 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100/50">
                          {req}
                        </span>
                      ))}
                      {job.requirements.length > 3 && (
                        <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
                          +{job.requirements.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobsTable;
