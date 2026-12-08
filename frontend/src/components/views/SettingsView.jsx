import React from 'react';
import {
  Settings,
  Shield,
  Database,
  Users,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Lock,
  Server,
  FileCode,
} from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { Badge } from '../common/Badge';

export function SettingsView({
  users,
  activeUser,
  onUserChange,
  onResetDatabase,
}) {
  const roles = [
    { name: 'Administrator', access: 'Full system control, schema migrations, user provisioning, master DB deletion.' },
    { name: 'Managing Director', access: 'Global oversight across all LATAM territories, projects, financials, and contracts.' },
    { name: 'Project Manager', access: 'Direct mandate management, requirement weights tuning, candidate approval for assigned projects.' },
    { name: 'Business Development Manager', access: 'Outreach execution, meetings scheduling, proposal tracking, and pipeline progression.' },
    { name: 'Business Analyst', access: 'Market intelligence research, laboratory profiling, data import/export, and report generation.' },
    { name: 'Sales Executive', access: 'Direct laboratory engagement, follow-up execution, and order logging.' },
  ];

  return (
    <div className="space-y-6 text-xs">
      {/* Top Header */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" />
          <span>System Settings & Role-Based Access Control</span>
        </h2>
        <p className="text-xs text-slate-500">
          Configure security profiles, database connectivity (Supabase PostgreSQL), and test environments
        </p>
      </div>

      {/* Backend & Supabase Configuration Status */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Supabase PostgreSQL Database</h3>
              <p className="text-[11px] text-slate-500">Cloud backend configuration and Row Level Security (RLS)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
              isSupabaseConfigured
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500' : 'bg-blue-500'}`} />
              <span>{isSupabaseConfigured ? 'Connected to Supabase Project' : 'Offline / In-Memory Demo Store Active'}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
              <Server className="w-3.5 h-3.5 text-slate-500" />
              <span>Database Connection Parameters</span>
            </h4>
            <div className="space-y-1 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">VITE_SUPABASE_URL:</span>
                <span className="text-slate-800 truncate max-w-[220px]">
                  {import.meta.env.VITE_SUPABASE_URL || 'Not specified (Running Mock Store)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">VITE_SUPABASE_ANON_KEY:</span>
                <span className="text-slate-800">
                  {import.meta.env.VITE_SUPABASE_ANON_KEY ? '••••••••••••••••' : 'None'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Schema Migrations:</span>
                <span className="text-emerald-700 font-semibold">20 Tables + RLS Policies Ready</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                <FileCode className="w-3.5 h-3.5 text-slate-500" />
                <span>SQL Migration Files Available</span>
              </h4>
              <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
                Migration script located at <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 font-mono text-slate-800">supabase/migrations/20260101_initial_schema.sql</code>. Includes all 20 essential tables, enums, triggers, and RLS security policies.
              </p>
            </div>

            <button
              onClick={onResetDatabase}
              className="mt-2 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Local Demo Data</span>
            </button>
          </div>
        </div>
      </div>

      {/* Role-Based Access Control */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Role-Based Access Control (RBAC)</h3>
              <p className="text-[11px] text-slate-500">Six internal roles configured according to governance policy</p>
            </div>
          </div>

          <span className="text-xs text-slate-500">
            Active Simulator: <strong className="text-slate-900">{activeUser.full_name} ({activeUser.role})</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {roles.map((r, i) => (
            <div key={i} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs">{r.name}</span>
                {activeUser.role === r.name && (
                  <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-blue-600 text-white">
                    Active
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">{r.access}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team User Accounts */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Provisioned Team Members</h3>
          </div>
          <span className="text-slate-400 text-xs">Switch current session identity</span>
        </div>

        <div className="divide-y divide-slate-100">
          {users.map(u => (
            <div key={u.id} className="py-2.5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                  {u.full_name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{u.full_name}</p>
                  <p className="text-slate-500 text-[11px]">{u.email} • {u.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant={u.role === 'Administrator' ? 'purple' : u.role === 'Managing Director' ? 'indigo' : 'default'}>
                  {u.role}
                </Badge>
                {activeUser.id !== u.id && (
                  <button
                    onClick={() => onUserChange(u)}
                    className="text-xs text-blue-600 hover:underline font-semibold"
                  >
                    Switch to User
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
