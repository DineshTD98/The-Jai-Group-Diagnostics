import React, { useState } from 'react';
import {
  FolderKanban,
  Plus,
  Search,
  ExternalLink,
  Calendar,
  User,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Cpu,
  Edit,
  Trash2,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';

export function ProjectsView({
  projects,
  onOpenAdd,
  onOpenEdit,
  onDeleteProject,
  onSelectProject,
  onLaunchMapping,
  companyProjects = [],
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredProjects = projects.filter(p => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        p.name.toLowerCase().includes(q) ||
        p.project_id.toLowerCase().includes(q) ||
        p.principal_company.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      if (!matches) return false;
    }
    if (statusFilter && p.project_status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-blue-600" />
            <span>Diagnostic Projects & Mandates</span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-semibold border border-slate-200">
              {filteredProjects.length} Projects
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Principal diagnostic accounts (e.g. MedGenome) with target LATAM territories and custom match criteria
          </p>
        </div>

        <button
          onClick={onOpenAdd}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Diagnostic Project</span>
        </button>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name, principal, category..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
        >
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Planning">Planning</option>
          <option value="On Hold">On Hold</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredProjects.map((project) => {
          // Calculate project specific metrics from companyProjects
          const mapped = companyProjects.filter(cp => cp.project_id === project.id);
          const approved = mapped.filter(m => m.is_approved).length;
          const highPriority = mapped.filter(m => m.match_priority === 'High-Priority').length;
          const inDiscussion = mapped.filter(m => m.outreach_status.includes('Discussion') || m.outreach_status.includes('Meeting')).length;
          const activePartners = mapped.filter(m => m.commercial_status === 'Active Commercial Partner').length;

          return (
            <div
              key={project.id}
              className="bg-white rounded-xl border border-slate-200/90 shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header line */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {project.project_id}
                      </span>
                      <StatusBadge status={project.project_status} />
                    </div>
                    <h3 
                      onClick={() => onSelectProject(project)}
                      className="text-base font-bold text-slate-900 mt-1 cursor-pointer hover:text-blue-600 transition"
                    >
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => onOpenEdit(project)}
                      className="p-1.5 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                      title="Edit Project"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteProject(project)}
                      className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Principal & Manager */}
                <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-slate-800">Principal: {project.principal_company}</span>
                  <span>•</span>
                  <span>Manager: {project.project_manager || 'Carlos Mendoza'}</span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Target Countries & Categories Tags */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
                    <span className="text-slate-400 font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>Territories:</span>
                    </span>
                    {(project.target_countries || []).map((cntry, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
                        {cntry}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
                    <span className="text-slate-400 font-semibold">Categories:</span>
                    {(project.diagnostic_categories || []).map((cat, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-medium border border-blue-200">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Mini Dashboard Figures */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200 text-center text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Mapped</span>
                    <span className="text-sm font-extrabold text-slate-800">{mapped.length}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Approved</span>
                    <span className="text-sm font-extrabold text-blue-600">{approved}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Discussions</span>
                    <span className="text-sm font-extrabold text-amber-600">{inDiscussion}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Partners</span>
                    <span className="text-sm font-extrabold text-emerald-600">{activePartners}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  onClick={() => onLaunchMapping(project.id)}
                  className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold transition"
                >
                  <Cpu className="w-4 h-4 text-blue-500" />
                  <span>Run Auto-Mapping</span>
                </button>

                <button
                  onClick={() => onSelectProject(project)}
                  className="flex items-center gap-1 font-semibold text-slate-700 hover:text-slate-900 transition"
                >
                  <span>Project Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredProjects.length === 1 && (
          <div
            onClick={onOpenAdd}
            className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-50/20 transition group min-h-[300px]"
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-100 group-hover:scale-105 transition">
              <Plus className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition">
              Register New Diagnostic Project
            </h4>
            <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
              Define new principal diagnostic mandates (e.g. Molecular Diagnostics, Genetics, NGS) with target territories and custom matching criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
