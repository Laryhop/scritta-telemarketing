import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendUp, 
  colorClass = 'text-brand-blue' 
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-start justify-between transition-colors">
      <div>
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">{title}</h3>
        <p className={`text-3xl font-bold ${colorClass}`}>{value}</p>
        {trend && (
          <p className={`text-xs font-medium mt-2 flex items-center gap-1 ${trendUp ? 'text-green-600 dark:text-green-400' : 'text-brand-red dark:text-red-400'}`}>
            <span>{trendUp ? '↑' : '↓'}</span>
            {trend}
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 ${colorClass}`}>
        <Icon size={24} />
      </div>
    </div>
  );
};
