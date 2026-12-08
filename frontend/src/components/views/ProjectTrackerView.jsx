import React, { useState } from 'react';
import {
  GitCompare,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Edit,
  Trash2,
  Building2,
  FolderKanban,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';
import { Modal } from '../common/Modal';

export function ProjectTrackerView({
  mappings,
  projects,
  companies,
  onUpdateStatus,
  onDeleteRelationship,
  onSelectCompany,
}) {
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedOutreach, setSelectedOutreach] = useState('');
  const [selectedCommercial, setSelectedCommercial] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingRemarksMapping, setEditingRemarksMapping] = useState(null);
  const [remarksInput, setRemarksInput] = useState('');
  const [nextFollowupInput, setNextFollowupInput] = useState('');

  const filteredMappings = mappings.filter(m => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        m.company_name?.toLowerCase().includes(q) ||
        m.project_name?.toLowerCase().includes(q) ||
        m.assigned_employee?.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (selectedProject && m.project_id !== selectedProject) return false;
    if (selectedOutreach && m.outreach_status !== selectedOutreach) return false;
    if (selectedCommercial && m.commercial_status !== selectedCommercial) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span>Company-Project Relationship Tracker</span>
          <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200">
            {filteredMappings.length} Relationships
          </span>
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Independent outreach, meeting, and commercial statuses per project mandate (never mixed with master status)
        </p>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company or project..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Projects</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.principal_company} ({p.project_id})</option>
            ))}
          </select>

          <select
            value={selectedOutreach}
            onChange={(e) => setSelectedOutreach(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Outreach Statuses</option>
            <option value="Not Contacted">Not Contacted</option>
            <option value="Contacted">Contacted</option>
            <option value="Follow-up Sent">Follow-up Sent</option>
            <option value="Meeting Scheduled">Meeting Scheduled</option>
            <option value="Call Completed">Call Completed</option>
            <option value="Discussions In Progress">Discussions In Progress</option>
            <option value="Declined">Declined</option>
          </select>

          <select
            value={selectedCommercial}
            onChange={(e) => setSelectedCommercial(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Commercial Statuses</option>
            <option value="Prospect">Prospect</option>
            <option value="In Negotiation">In Negotiation</option>
            <option value="Terms Agreed">Terms Agreed</option>
            <option value="MoU Signed">MoU Signed</option>
            <option value="Active Commercial Partner">Active Commercial Partner</option>
            <option value="Lost Opportunity">Lost Opportunity</option>
          </select>
        </div>
      </div>

      {/* Tracker Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap">
                <th className="py-3.5 px-4 min-w-[200px]">Company</th>
                <th className="py-3.5 px-4 min-w-[200px]">Project Mandate</th>
                <th className="py-3.5 px-4 min-w-[110px]">Match Score</th>
                <th className="py-3.5 px-4 min-w-[170px]">Outreach Status</th>
                <th className="py-3.5 px-4 min-w-[140px]">Interest Level</th>
                <th className="py-3.5 px-4 min-w-[170px]">Commercial Status</th>
                <th className="py-3.5 px-4 min-w-[160px]">Assigned / Follow-up</th>
                <th className="py-3.5 px-4 min-w-[120px] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMappings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400">
                    No relationships match current filters
                  </td>
                </tr>
              ) : (
                filteredMappings.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-4 px-4 min-w-[200px]">
                      <p 
                        className="font-bold text-slate-900 cursor-pointer hover:text-blue-600 transition text-sm"
                        onClick={() => {
                          const comp = companies.find(c => c.id === m.company_id);
                          if (comp) onSelectCompany(comp);
                        }}
                      >
                        {m.company_name}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{m.company_country}</p>
                    </td>

                    <td className="py-4 px-4 min-w-[200px] font-semibold text-slate-800">
                      {m.project_name}
                    </td>

                    <td className="py-4 px-4 min-w-[110px]">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-black inline-block ${
                        m.match_score >= 75 ? 'bg-emerald-100 text-emerald-800' : m.match_score >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {m.match_score}%
                      </span>
                    </td>

                    <td className="py-4 px-4 min-w-[170px]">
                      <select
                        value={m.outreach_status}
                        onChange={(e) => onUpdateStatus(m.id, { outreach_status: e.target.value })}
                        className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 font-medium text-slate-700 w-full"
                      >
                        <option value="Not Contacted">Not Contacted</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Follow-up Sent">Follow-up Sent</option>
                        <option value="Meeting Scheduled">Meeting Scheduled</option>
                        <option value="Call Completed">Call Completed</option>
                        <option value="Discussions In Progress">Discussions In Progress</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </td>

                    <td className="py-4 px-4 min-w-[140px] whitespace-nowrap">
                      <StatusBadge status={m.interest_status} />
                    </td>

                    <td className="py-4 px-4 min-w-[170px]">
                      <select
                        value={m.commercial_status}
                        onChange={(e) => onUpdateStatus(m.id, { commercial_status: e.target.value })}
                        className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 font-medium text-slate-700 w-full"
                      >
                        <option value="Prospect">Prospect</option>
                        <option value="In Negotiation">In Negotiation</option>
                        <option value="Terms Agreed">Terms Agreed</option>
                        <option value="MoU Signed">MoU Signed</option>
                        <option value="Active Commercial Partner">Active Commercial Partner</option>
                        <option value="Lost Opportunity">Lost Opportunity</option>
                      </select>
                    </td>

                    <td className="py-4 px-4 min-w-[160px]">
                      <p className="font-semibold text-slate-800">{m.assigned_employee || 'Carlos Mendoza'}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {m.next_follow_up_date ? `Next: ${m.next_follow_up_date}` : 'No date set'}
                      </p>
                    </td>

                    <td className="py-4 px-4 min-w-[100px] text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => {
                            setEditingRemarksMapping(m);
                            setRemarksInput(m.remarks || '');
                            setNextFollowupInput(m.next_follow_up_date || '');
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition"
                          title="Edit Relationship Notes"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {onDeleteRelationship && (
                          <button
                            onClick={() => onDeleteRelationship(m)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Remove Relationship"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Relationship Notes & Follow-up Modal */}
      <Modal
        isOpen={!!editingRemarksMapping}
        onClose={() => setEditingRemarksMapping(null)}
        title={`Relationship Notes: ${editingRemarksMapping?.company_name}`}
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Internal Notes & Remarks</label>
            <textarea
              rows={3}
              value={remarksInput}
              onChange={(e) => setRemarksInput(e.target.value)}
              placeholder="Record feedback, partner requirements, rebate agreements..."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Next Follow-up Due Date</label>
            <input
              type="date"
              value={nextFollowupInput}
              onChange={(e) => setNextFollowupInput(e.target.value)}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => setEditingRemarksMapping(null)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (editingRemarksMapping) {
                  onUpdateStatus(editingRemarksMapping.id, {
                    remarks: remarksInput,
                    next_follow_up_date: nextFollowupInput,
                  });
                }
                setEditingRemarksMapping(null);
              }}
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-xs transition"
            >
              Save Notes
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
