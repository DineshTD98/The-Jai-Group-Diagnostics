import React from 'react';
import {
  Search,
  Bell,
  Plus,
  Database,
  Building2,
  FolderKanban,
  CheckCircle2,
  AlertCircle,
  User,
  Shield,
  Layers,
} from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';

export function Header({
  currentView,
  onOpenAddCompany,
  onOpenAddProject,
  activeUser,
  onUserChange,
  availableUsers,
  globalSearchQuery,
  onGlobalSearchChange,
  onNotificationClick,
  overdueTasksCount = 0,
}) {
  const titles = {
    dashboard: { title: 'Executive Intelligence Dashboard', subtitle: 'Real-time overview of LATAM diagnostic laboratories, project pipelines, and commercial opportunities' },
    companies: { title: 'Master Company Database', subtitle: 'Centralized diagnostic provider directory across Latin America with structured capability profiling' },
    projects: { title: 'Diagnostic Projects Management', subtitle: 'Principal diagnostic mandates (MedGenome, Precision Oncology)' },
    products: { title: 'Diagnostic Product & Test Database', subtitle: 'Catalog of specialized clinical NGS panels, exomes, and liquid biopsies' },
    mapping: { title: 'Automated Mapping Engine', subtitle: 'Algorithmic multi-variable match scoring (0-100) recommending laboratories for approval' },
    tracker: { title: 'Company-Project Relationship Tracker', subtitle: 'Independent outreach, meeting, and commercial statuses per project mandate' },
    activities: { title: 'Meetings & Interactions Chronology', subtitle: 'Audited log of WhatsApp communications, calls, emails, and executive video conferences' },
    followups: { title: 'Follow-ups & Task Management', subtitle: 'Action items, deadlines, priority tracking, and overdue alert monitoring' },
    revenue: { title: 'Sales & Revenue Management', subtitle: 'Commercial opportunities, test volume pipeline, actual invoicing, and Jai Group commissions' },
    reports: { title: 'Reports & Export Center', subtitle: 'Download filtered Excel/CSV exports for executive briefings, principal reviews, and outreach batches' },
    documents: { title: 'Document & Protocols Vault', subtitle: 'Centralized repository of validation dossiers, clinical brochures, and signed agreements' },
    settings: { title: 'Settings & User Access Control', subtitle: 'Role-based permissions, Supabase configuration, and data integrity tools' },
  };

  const currentInfo = titles[currentView] || { title: 'Jai Group Portal', subtitle: 'Diagnostic Intelligence' };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        {/* Left: Title & Subtitle */}
        <div className="min-w-0 flex-1 mr-2">
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight truncate">
            {currentInfo.title}
          </h1>
          <p className="text-xs text-slate-500 truncate hidden md:block mt-0.5">
            {currentInfo.subtitle}
          </p>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
          {/* Global Search */}
          <div className="relative hidden lg:block w-44 xl:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => onGlobalSearchChange(e.target.value)}
              placeholder="Search portal..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-100 hover:bg-slate-100/90 focus:bg-white text-xs rounded-lg border border-transparent focus:border-blue-500 focus:outline-none transition"
            />
          </div>

          {/* Backend Status Indicator */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border bg-slate-50 text-slate-600 border-slate-200">
            <div className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-blue-500'}`} />
            <span>{isSupabaseConfigured ? 'Supabase Live' : 'Demo Store'}</span>
          </div>

          {/* Quick Action Buttons */}
          <button
            onClick={onOpenAddCompany}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Company</span>
          </button>

          <button
            onClick={onOpenAddProject}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Project</span>
          </button>

          {/* Notification Button */}
          <button
            onClick={onNotificationClick}
            className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
            title="Overdue follow-ups and alerts"
          >
            <Bell className="w-4 h-4" />
            {overdueTasksCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            )}
            {overdueTasksCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
            )}
          </button>

          {/* User Role Selector */}
          <div className="flex items-center pl-2 border-l border-slate-200">
            <div className="flex items-center space-x-2">
              <div 
                className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-200 flex-shrink-0"
                title={`${activeUser.full_name} (${activeUser.role})`}
              >
                {activeUser.full_name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="hidden xl:block text-left">
                <select
                  value={activeUser.id}
                  onChange={(e) => {
                    const u = availableUsers.find(x => x.id === e.target.value);
                    if (u) onUserChange(u);
                  }}
                  className="text-xs font-semibold text-slate-800 bg-transparent border-0 focus:ring-0 p-0 cursor-pointer pr-3"
                >
                  {availableUsers.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.full_name} ({user.role})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 -mt-0.5">{activeUser.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
