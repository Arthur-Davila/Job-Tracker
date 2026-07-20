import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MapPin, TrendingUp } from 'lucide-react';
import type { ChartData } from '../../types';

interface LocationChartProps {
  data: ChartData[];
}

const COLORS = ['#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef'];

const LocationChart: React.FC<LocationChartProps> = ({ data }) => {
  return (
    <div className="glass-effect rounded-2xl p-6 border border-blue-100/50 shadow-xl shadow-blue-500/5 card-hover animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            Vagas por Localização
          </h2>
          <p className="text-sm text-slate-500 mt-1">Distribuição geográfica das oportunidades</p>
        </div>
        <div className="px-3 py-1 bg-blue-50 rounded-full text-xs font-medium text-blue-600 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          +15%
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
          <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
            }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LocationChart;
