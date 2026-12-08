import React from 'react';
import {
  Building2,
  FolderKanban,
  Dna,
  Users2,
  PhoneCall,
  Clock,
  AlertTriangle,
  Calendar,
  DollarSign,
  TrendingUp,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Filter,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { StatCard } from '../common/StatCard';
import { Badge, StatusBadge } from '../common/Badge';

const PIE_COLORS = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

export function DashboardView({ metrics, onNavigate, projects, companies, followups, opportunities }) {
  if (!metrics) return null;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val || 0);
  };

  return (
    <div className="space-y-6">
      {/* 1. Core Summary Metrics Bar (Responsive 2 / 3 / 6 columns) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
        <StatCard
          title="LATAM Companies"
          value={metrics.total_companies}
          subtitle="Master Database"
          icon={Building2}
          color="blue"
          onClick={() => onNavigate('companies')}
        />
        <StatCard
          title="Contacted"
          value={metrics.total_contacted}
          subtitle={`${Math.round((metrics.total_contacted / (metrics.total_companies || 1)) * 100)}% outreach rate`}
          icon={PhoneCall}
          color="indigo"
          onClick={() => onNavigate('companies')}
        />
        <StatCard
          title="Not Contacted"
          value={metrics.total_not_contacted}
          subtitle="Target Prospect Pool"
          icon={Users2}
          color="amber"
          onClick={() => onNavigate('companies')}
        />
        <StatCard
          title="Interested Leads"
          value={metrics.total_interested}
          subtitle="In Discussions"
          icon={TrendingUp}
          color="purple"
          onClick={() => onNavigate('tracker')}
        />
        <StatCard
          title="Active Partners"
          value={metrics.total_active_partners}
          subtitle="Signed Agreements"
          icon={CheckCircle2}
          color="emerald"
          onClick={() => onNavigate('companies')}
        />
        <StatCard
          title="Active Projects"
          value={`${metrics.active_projects} / ${metrics.total_projects}`}
          subtitle={`${metrics.total_products} Diagnostic Products`}
          icon={FolderKanban}
          color="blue"
          onClick={() => onNavigate('projects')}
        />
      </div>

      {/* 2. Secondary Operational & Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-blue-300 text-[11px] font-bold uppercase tracking-wider mb-2">
              <span>Potential Pipeline</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-3xl font-black tracking-tight text-white">
              {formatCurrency(metrics.potential_business_opportunities_usd)}
            </h3>
            <p className="text-xs text-blue-200 mt-1">
              Expected Annual B2B Value
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-blue-800/60 flex items-center justify-between text-xs">
            <span className="text-blue-300">Jai Commission (15%):</span>
            <span className="font-extrabold text-emerald-400">
              {formatCurrency(metrics.expected_commissions_usd)}
            </span>
          </div>
        </div>

        <StatCard
          title="Upcoming Follow-ups"
          value={metrics.upcoming_followups}
          subtitle="Scheduled this month"
          icon={Clock}
          color="blue"
          onClick={() => onNavigate('followups')}
        />

        <StatCard
          title="Overdue Tasks"
          value={metrics.overdue_followups}
          subtitle={metrics.overdue_followups > 0 ? "Action required" : "All on schedule"}
          icon={AlertTriangle}
          color={metrics.overdue_followups > 0 ? "rose" : "emerald"}
          onClick={() => onNavigate('followups')}
        />

        <StatCard
          title="Interactions Logged"
          value={metrics.meetings_scheduled}
          subtitle="Executive touchpoints"
          icon={Calendar}
          color="indigo"
          onClick={() => onNavigate('activities')}
        />
      </div>

      {/* 3. Interactive Charts Grid with Ample Padding and Margin */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Country Distribution Bar Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>Companies by LATAM Country</span>
              </h3>
              <p className="text-xs text-slate-500">Geographic footprint across Latin America</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              {metrics.companies_by_country.length} Active Market{metrics.companies_by_country.length === 1 ? '' : 's'}
            </span>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.companies_by_country} margin={{ top: 15, right: 20, left: 0, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="country" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" stroke="#64748b" />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="#64748b" width={30} />
                <Tooltip
                  formatter={(val) => [`${val} Companies`, 'Count']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px', border: 'none' }}
                />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={55} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Diagnostic Specializations Pie Chart (Properly sized with zero legend overlap) */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Dna className="w-4 h-4 text-indigo-600" />
                <span>Diagnostic Specialization Breakdown</span>
              </h3>
              <p className="text-xs text-slate-500">Laboratory capability profile</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metrics.specialization_distribution}
                  cx="50%"
                  cy="42%"
                  innerRadius={45}
                  outerRadius={72}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {metrics.specialization_distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [`${val} Capabilities`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px', border: 'none' }}
                />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom" 
                  align="center" 
                  wrapperStyle={{ fontSize: '11px', paddingTop: '15px' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Mapping Summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-emerald-600" />
                <span>Project-wise Company Mapping Status</span>
              </h3>
              <p className="text-xs text-slate-500">Identified vs Approved candidates</p>
            </div>
            <button
              onClick={() => onNavigate('mapping')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 hover:underline"
            >
              <span>Launch Engine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.project_mapping_summary} margin={{ top: 15, right: 20, left: 0, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="project" tick={{ fontSize: 11 }} angle={-10} textAnchor="end" stroke="#64748b" />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="#64748b" width={30} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px', border: 'none' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="mapped" name="Mapped Labs" fill="#93c5fd" radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="approved" name="Approved for Outreach" fill="#2563eb" radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="in_discussion" name="Active Discussions" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product-wise Interest Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                <span>Product Interest Pipeline</span>
              </h3>
              <p className="text-xs text-slate-500">Commercial interest across diagnostic tests</p>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 hover:underline"
            >
              <span>View Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={metrics.product_interest_breakdown} margin={{ top: 15, right: 30, left: 10, bottom: 15 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis type="category" dataKey="status" tick={{ fontSize: 11 }} width={135} stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px', border: 'none' }} />
                <Bar dataKey="count" name="Companies" fill="#f59e0b" radius={[0, 6, 6, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4. Action Center: Follow-ups & Strategic Deals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Follow-ups */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Upcoming & Urgent Follow-ups</h3>
              </div>
              <button
                onClick={() => onNavigate('followups')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                View all ({followups.length})
              </button>
            </div>

            <div className="space-y-3">
              {followups.slice(0, 4).map((f) => {
                const isOverdue = f.status !== 'Completed' && f.due_date < new Date().toISOString().split('T')[0];
                return (
                  <div
                    key={f.id}
                    className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-3 ${
                      isOverdue ? 'bg-rose-50/60 border-rose-200' : 'bg-slate-50 border-slate-200/80'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-slate-900 truncate">{f.title}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5 truncate">
                        {f.company_name} • Assigned: <strong className="text-slate-700">{f.assigned_to}</strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant={f.priority === 'Urgent' ? 'danger' : f.priority === 'High' ? 'warning' : 'default'} size="xs">
                        {f.priority}
                      </Badge>
                      <span className={`text-[11px] font-semibold whitespace-nowrap ${isOverdue ? 'text-rose-600 font-bold' : 'text-slate-500'}`}>
                        {f.due_date}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Active Commercial Opportunities */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Strategic Commercial Opportunities</h3>
              </div>
              <button
                onClick={() => onNavigate('revenue')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                View pipeline
              </button>
            </div>

            <div className="space-y-3">
              {opportunities.slice(0, 4).map((opp) => (
                <div
                  key={opp.id}
                  className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50 text-xs flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-900 truncate">{opp.deal_title}</p>
                    <p className="text-slate-500 text-[11px] mt-0.5 truncate">
                      {opp.company_name} • {opp.estimated_monthly_volume} tests/month
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-black text-slate-900 text-sm">
                      {formatCurrency(opp.expected_annual_revenue)}
                    </p>
                    <div className="mt-0.5">
                      <StatusBadge status={opp.deal_status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
