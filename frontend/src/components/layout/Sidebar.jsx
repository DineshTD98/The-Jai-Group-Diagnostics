import React from 'react';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  Dna,
  Cpu,
  GitCompare,
  CalendarCheck2,
  ListTodo,
  TrendingUp,
  FileSpreadsheet,
  FileText,
  Settings,
  ChevronRight,
  ShieldCheck,
  Globe2,
} from 'lucide-react';

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'companies', label: 'Company Database', icon: Building2 },
  { id: 'projects', label: 'Diagnostic Projects', icon: FolderKanban },
  { id: 'products', label: 'Product Database', icon: Dna },
  { id: 'mapping', label: 'Automated Mapping', icon: Cpu, badge: 'Core' },
  { id: 'tracker', label: 'Project Tracker', icon: GitCompare },
  { id: 'activities', label: 'Meetings & Activities', icon: CalendarCheck2 },
  { id: 'followups', label: 'Follow-ups & Tasks', icon: ListTodo },
  { id: 'revenue', label: 'Sales & Revenue', icon: TrendingUp },
  { id: 'reports', label: 'Reports & Analytics', icon: FileSpreadsheet },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'settings', label: 'Settings & Users', icon: Settings },
];

export function Sidebar({ currentView, onViewChange, pendingTasksCount = 0 }) {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col flex-shrink-0 border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 font-bold text-lg">
            JG
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-base tracking-tight leading-tight">JAI GROUP</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-400 font-semibold px-1.5 py-0.5 rounded border border-blue-400/30">LATAM</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Diagnostic Intelligence</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-300">
          Main Intelligence
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-sm shadow-blue-600/30'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3 truncate">
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              
              {item.badge && (
                <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
                  {item.badge}
                </span>
              )}

              {item.id === 'followups' && pendingTasksCount > 0 && (
                <span className="text-[11px] px-1.5 py-0.2 rounded-full font-bold bg-amber-500 text-slate-950">
                  {pendingTasksCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom LATAM coverage pill & status */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span className="flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Coverage</span>
          </span>
          <span className="text-white font-semibold">10 Countries</span>
        </div>
        <div className="text-[11px] text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-200 font-medium">Internal Portal</span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">v2.4.0</span>
        </div>
      </div>
    </aside>
  );
}
