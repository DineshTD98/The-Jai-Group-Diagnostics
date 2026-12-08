import React from 'react';

export function StatCard({ title, value, subtitle, icon: Icon, color = 'blue', trend = null, onClick }) {
  const colorStyles = {
    blue: {
      bg: 'bg-blue-50 text-blue-600',
      border: 'hover:border-blue-300',
      sub: 'text-blue-600',
    },
    emerald: {
      bg: 'bg-emerald-50 text-emerald-600',
      border: 'hover:border-emerald-300',
      sub: 'text-emerald-600',
    },
    amber: {
      bg: 'bg-amber-50 text-amber-600',
      border: 'hover:border-amber-300',
      sub: 'text-amber-600',
    },
    rose: {
      bg: 'bg-rose-50 text-rose-600',
      border: 'hover:border-rose-300',
      sub: 'text-rose-600',
    },
    indigo: {
      bg: 'bg-indigo-50 text-indigo-600',
      border: 'hover:border-indigo-300',
      sub: 'text-indigo-600',
    },
    purple: {
      bg: 'bg-purple-50 text-purple-600',
      border: 'hover:border-purple-300',
      sub: 'text-purple-600',
    },
  };

  const style = colorStyles[color] || colorStyles.blue;

  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-xl border border-slate-200/90 p-4 sm:p-5 shadow-sm transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-md' : ''
      } ${style.border}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1 truncate" title={title}>
            {title}
          </p>
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1 font-medium truncate" title={subtitle}>
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-lg flex-shrink-0 ${style.bg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {trend && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 truncate mr-2">{trend.label}</span>
          <span className={`font-semibold flex-shrink-0 ${trend.positive ? 'text-emerald-600' : 'text-slate-600'}`}>
            {trend.value}
          </span>
        </div>
      )}
    </div>
  );
}
