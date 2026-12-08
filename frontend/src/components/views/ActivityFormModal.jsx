import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { CalendarCheck2 } from 'lucide-react';

export function ActivityFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  companies = [],
  projects = [],
}) {
  const [formData, setFormData] = useState({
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

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        company_id: initialData.company_id || companies[0]?.id || '',
        project_id: initialData.project_id || projects[0]?.id || '',
        activity_date: initialData.activity_date ? initialData.activity_date.slice(0, 16) : new Date().toISOString().slice(0, 16),
      });
    } else {
      setFormData({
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
    }
    setErrors({});
  }, [initialData, isOpen, companies, projects]);

  const validate = () => {
    const errs = {};
    if (!formData.description.trim()) errs.description = 'Touchpoint description is required';
    if (!formData.company_id) errs.company_id = 'Company is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const comp = companies.find(c => c.id === formData.company_id);
    const prj = projects.find(p => p.id === formData.project_id);

    onSubmit({
      ...formData,
      company_name: comp ? comp.name : '',
      project_name: prj ? prj.name : '',
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Interaction / Activity' : 'Log New Interaction'}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Company / Laboratory *</label>
            <select
              value={formData.company_id}
              onChange={(e) => setFormData({ ...formData, company_id: e.target.value })}
              className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white ${
                errors.company_id ? 'border-rose-500' : 'border-slate-300'
              }`}
            >
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.country})</option>
              ))}
            </select>
            {errors.company_id && <p className="text-rose-500 text-[10px] mt-0.5">{errors.company_id}</p>}
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Associated Project</label>
            <select
              value={formData.project_id}
              onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="">None / General Relationship</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Interaction Type</label>
            <select
              value={formData.activity_type}
              onChange={(e) => setFormData({ ...formData, activity_type: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="Online Meeting">Online Meeting</option>
              <option value="Phone Call">Phone Call</option>
              <option value="WhatsApp Communication">WhatsApp Communication</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Catalogue Shared">Catalogue Shared</option>
              <option value="Technical Discussion">Technical Discussion</option>
              <option value="Physical Meeting">Physical Meeting</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Date & Time</label>
            <input
              type="datetime-local"
              value={formData.activity_date}
              onChange={(e) => setFormData({ ...formData, activity_date: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Jai Group Lead</label>
            <input
              type="text"
              value={formData.responsible_employee}
              onChange={(e) => setFormData({ ...formData, responsible_employee: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Touchpoint Title / Overview *</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="e.g. Introductory video call with Head of Molecular Pathology"
            className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              errors.description ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {errors.description && <p className="text-rose-500 text-[10px] mt-0.5">{errors.description}</p>}
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Meeting Summary & Notes</label>
          <textarea
            rows={3}
            value={formData.meeting_summary}
            onChange={(e) => setFormData({ ...formData, meeting_summary: e.target.value })}
            placeholder="Key discussion points, customer feedback, test requirements..."
            className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Action Items / Next Steps</label>
            <input
              type="text"
              value={formData.action_items}
              onChange={(e) => setFormData({ ...formData, action_items: e.target.value })}
              placeholder="e.g. Send custom rebate tier and sample SOP"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Next Follow-up Due Date</label>
            <input
              type="date"
              value={formData.next_follow_up}
              onChange={(e) => setFormData({ ...formData, next_follow_up: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-xs transition"
          >
            {initialData ? 'Save Changes' : 'Log Touchpoint'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
