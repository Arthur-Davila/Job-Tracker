import React from 'react';
import { Briefcase, Users, CheckCircle, Clock, TrendingUp, Award } from 'lucide-react';
import type { StatusCounts } from '../../types';

interface StatsCardsProps {
  totalJobs: number;
  statusCounts: StatusCounts;
}

const StatsCards: React.FC<StatsCardsProps> = ({ totalJobs, statusCounts }) => {
  const statsCards = [
    { 
      title: 'Total de Vagas', 
      value: totalJobs, 
      icon: Briefcase, 
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      textColor: 'text-blue-600',
      borderColor: 'border-blue-200',
      iconBg: 'bg-blue-500',
      subtitle: '+12% este mês'
    },
    { 
      title: 'Em Entrevista', 
      value: statusCounts.interview, 
      icon: Users, 
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      textColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      iconBg: 'bg-purple-500',
      subtitle: '5 agendadas'
    },
    { 
      title: 'Aprovados', 
      value: statusCounts.approved, 
      icon: Award, 
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-50 to-emerald-100',
      textColor: 'text-emerald-600',
      borderColor: 'border-emerald-200',
      iconBg: 'bg-emerald-500',
      subtitle: '⭐ Taxa de 40%'
    },
    { 
      title: 'Pendentes', 
      value: statusCounts.waiting + statusCounts.todo, 
      icon: Clock, 
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-50 to-amber-100',
      textColor: 'text-amber-600',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-500',
      subtitle: 'Aguardando ação'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statsCards.map((stat, index) => (
        <div 
          key={index} 
          className={`group relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-6 border ${stat.borderColor} card-hover animate-slide-up`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                <p className={`text-3xl font-bold ${stat.textColor} mt-2`}>{stat.value}</p>
                <p className="text-xs text-slate-500 mt-1">{stat.subtitle}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg shadow-${stat.textColor}/20`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mt-4 h-1 w-full bg-slate-200/50 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 group-hover:w-full`} 
                   style={{ width: `${Math.min(100, (stat.value / 10) * 100)}%` }}></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
