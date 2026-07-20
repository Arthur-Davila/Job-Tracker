import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Code2 } from 'lucide-react';
import type { ChartData } from '../../types';

interface RequirementsChartProps {
  data: ChartData[];
}

const COLORS = ['#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f43f5e', '#f59e0b'];

const RequirementsChart: React.FC<RequirementsChartProps> = ({ data }) => {
  return (
    <div className="glass-effect rounded-2xl p-6 border border-emerald-100/50 shadow-xl shadow-emerald-500/5 card-hover animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-500" />
            Principais Requisitos
          </h2>
          <p className="text-sm text-slate-500 mt-1">Tecnologias mais requisitadas</p>
        </div>
        <div className="px-3 py-1 bg-emerald-50 rounded-full text-xs font-medium text-emerald-600 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          Top 8
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis type="number" tick={{ fill: '#64748b', fontSize: 12 }} />
          <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#64748b', fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
            }}
          />
          <Bar dataKey="value" radius={[0, 8, 8, 0]}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[index % COLORS.length]}
                className="transition-all duration-300 hover:opacity-80"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RequirementsChart;
