import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AlertCircle, TrendingUp } from 'lucide-react';
import type { ChartData } from '../../types';

interface StatusChartProps {
  data: ChartData[];
}

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6'];

const StatusChart: React.FC<StatusChartProps> = ({ data }) => {
  return (
    <div className="glass-effect rounded-2xl p-6 border border-purple-100/50 shadow-xl shadow-purple-500/5 card-hover animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-purple-500" />
            Distribuição de Status
          </h2>
          <p className="text-sm text-slate-500 mt-1">Visão geral do progresso</p>
        </div>
        <div className="px-3 py-1 bg-purple-50 rounded-full text-xs font-medium text-purple-600 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          Atualizado
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            className="hover:opacity-80 transition-opacity"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[index % COLORS.length]}
                className="transition-all duration-300 hover:scale-105"
              />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
            formatter={(value) => <span className="text-sm text-slate-700">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatusChart;
