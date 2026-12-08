import React, { useState } from 'react';
import {
  CalendarCheck2,
  Plus,
  Search,
  Filter,
  MessageSquare,
  Phone,
  Mail,
  Video,
  FileText,
  User,
  Building2,
  FolderKanban,
  CheckCircle2,
  Edit,
  Trash2,
} from 'lucide-react';
import { Modal } from '../common/Modal';

export function ActivitiesView({
  activities,
  companies,
  projects,
  onOpenAdd,
  onOpenEdit,
  onDeleteActivity,
  onAddActivity,
  onSelectCompany,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newActivity, setNewActivity] = useState({
    company_id: companies[0]?.id || '',
    project_id: projects[0]?.id || '',
    activity_type: 'Online Meeting',
    activity_date: new Date().toISOString().slice(0, 16),
    description: '',
    meeting_summary: '',
    action_items: '',
    responsible_employee: 'Carlos Mendoza',
    next_follow_up: '',
  });

  const filteredActivities = activities.filter(a => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        a.company_name?.toLowerCase().includes(q) ||
        a.description?.toLowerCase().includes(q) ||
        a.meeting_summary?.toLowerCase().includes(q) ||
        a.responsible_employee?.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (typeFilter && a.activity_type !== typeFilter) return false;
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newActivity.description.trim()) return;

    const company = companies.find(c => c.id === newActivity.company_id);
    const project = projects.find(p => p.id === newActivity.project_id);

    onAddActivity({
      ...newActivity,
      company_name: company ? company.name : 'Diagnostic Laboratory',
      project_name: project ? project.name : '',
    });

    setIsModalOpen(false);
    setNewActivity({
      company_id: companies[0]?.id || '',
      project_id: projects[0]?.id || '',
      activity_type: 'Online Meeting',
      activity_date: new Date().toISOString().slice(0, 16),
      description: '',
      meeting_summary: '',
      action_items: '',
      responsible_employee: 'Carlos Mendoza',
      next_follow_up: '',
    });
  };

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CalendarCheck2 className="w-5 h-5 text-blue-600" />
            <span>Meetings & Activities Chronology</span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-semibold border border-slate-200">
              {filteredActivities.length} Logged Touchpoints
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Audited history of emails, calls, WhatsApp chats, proposals sent, and technical briefings
          </p>
        </div>

        <button
          onClick={() => (onOpenAdd ? onOpenAdd() : setIsModalOpen(true))}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Log New Interaction</span>
        </button>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search interaction notes, company name, summary..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition text-xs"
        >
          <option value="">All Interaction Types</option>
          <option value="Online Meeting">Online Meeting</option>
          <option value="Phone Call">Phone Call</option>
          <option value="WhatsApp Communication">WhatsApp Communication</option>
          <option value="Proposal Sent">Proposal Sent</option>
          <option value="Catalogue Shared">Catalogue Shared</option>
          <option value="Technical Discussion">Technical Discussion</option>
          <option value="Physical Meeting">Physical Meeting</option>
        </select>
      </div>

      {/* Chronological Timeline */}
      <div className="space-y-4">
        {filteredActivities.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400">
            <CalendarCheck2 className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-600">No activities recorded</p>
            <p className="text-xs text-slate-400 mt-1">Click 'Log New Interaction' to add a touchpoint</p>
          </div>
        ) : (
          filteredActivities.map((act) => (
            <div
              key={act.id}
              className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition text-xs space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[11px]">
                    {act.activity_type}
                  </span>
                  <span
                    className="font-bold text-slate-900 hover:text-blue-600 cursor-pointer text-sm"
                    onClick={() => {
                      const comp = companies.find(c => c.id === act.company_id);
                      if (comp) onSelectCompany(comp);
                    }}
                  >
                    {act.company_name}
                  </span>
                  {act.project_name && (
                    <span className="text-slate-500 font-medium hidden md:inline">
                      ({act.project_name})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-slate-500 text-[11px] flex-wrap">
                    <span>Date: <strong>{act.activity_date?.replace('T', ' ')}</strong></span>
                    <span>•</span>
                    <span>By <strong>{act.responsible_employee}</strong></span>
                  </div>

                  {(onOpenEdit || onDeleteActivity) && (
                    <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                      {onOpenEdit && (
                        <button
                          onClick={() => onOpenEdit(act)}
                          className="p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                          title="Edit Touchpoint"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {onDeleteActivity && (
                        <button
                          onClick={() => onDeleteActivity(act)}
                          className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Delete Touchpoint"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-800 font-medium text-xs leading-relaxed">
                {act.description}
              </p>

              {/* Meeting Summary Box */}
              {act.meeting_summary && (
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-slate-700">
                  <span className="font-bold text-slate-900 block text-[11px] mb-0.5">Discussion Summary:</span>
                  <p className="leading-relaxed">{act.meeting_summary}</p>
                </div>
              )}

              {/* Action items */}
              {act.action_items && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-[11px]">
                  <span className="text-blue-700 font-semibold min-w-0 flex-1">
                    <strong>Next Steps:</strong> {act.action_items}
                  </span>
                  {act.next_follow_up && (
                    <span className="text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200 flex-shrink-0 self-start sm:self-auto">
                      Follow-up: {act.next_follow_up}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Log Activity Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Log Diagnostic Customer Touchpoint"
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company *</label>
              <select
                value={newActivity.company_id}
                onChange={(e) => setNewActivity({ ...newActivity, company_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.country})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Associated Project</label>
              <select
                value={newActivity.project_id}
                onChange={(e) => setNewActivity({ ...newActivity, project_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">No specific project</option>
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Activity Type *</label>
              <select
                value={newActivity.activity_type}
                onChange={(e) => setNewActivity({ ...newActivity, activity_type: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Online Meeting">Online Meeting</option>
                <option value="Physical Meeting">Physical Meeting</option>
                <option value="Phone Call">Phone Call</option>
                <option value="WhatsApp Communication">WhatsApp Communication</option>
                <option value="Proposal Sent">Proposal Sent</option>
                <option value="Catalogue Shared">Catalogue Shared</option>
                <option value="Technical Discussion">Technical Discussion</option>
                <option value="Commercial Discussion">Commercial Discussion</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Date & Time</label>
              <input
                type="datetime-local"
                value={newActivity.activity_date}
                onChange={(e) => setNewActivity({ ...newActivity, activity_date: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Activity Summary / Topic *</label>
            <input
              type="text"
              value={newActivity.description}
              onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
              placeholder="e.g. Executive video conference on 500-gene oncology panel pricing"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Detailed Discussion Notes</label>
            <textarea
              rows={3}
              value={newActivity.meeting_summary}
              onChange={(e) => setNewActivity({ ...newActivity, meeting_summary: e.target.value })}
              placeholder="Client questions, feedback on TAT, sequencer compatibility..."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Action Items</label>
              <input
                type="text"
                value={newActivity.action_items}
                onChange={(e) => setNewActivity({ ...newActivity, action_items: e.target.value })}
                placeholder="Send tiered rebate proposal"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Next Follow-up Date</label>
              <input
                type="date"
                value={newActivity.next_follow_up}
                onChange={(e) => setNewActivity({ ...newActivity, next_follow_up: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition"
            >
              Save Activity
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
