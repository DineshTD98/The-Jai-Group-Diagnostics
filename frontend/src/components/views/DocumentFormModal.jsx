import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';

export function DocumentFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  companies = [],
  projects = [],
}) {
  const [formData, setFormData] = useState({
    title: '',
    file_name: '',
    category: 'Technical',
    project_id: projects[0]?.id || '',
    company_id: '',
    uploaded_by: 'Carlos Mendoza',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        project_id: initialData.project_id || projects[0]?.id || '',
        company_id: initialData.company_id || '',
      });
    } else {
      setFormData({
        title: '',
        file_name: '',
        category: 'Technical',
        project_id: projects[0]?.id || '',
        company_id: '',
        uploaded_by: 'Carlos Mendoza',
      });
    }
    setErrors({});
  }, [initialData, isOpen, projects, companies]);

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Document title is required';
    if (!formData.file_name.trim()) errs.file_name = 'File name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const prj = projects.find(p => p.id === formData.project_id);
    const comp = companies.find(c => c.id === formData.company_id);

    onSubmit({
      ...formData,
      file_path: `/storage/${formData.file_name}`,
      file_size_bytes: initialData?.file_size_bytes || 1450000,
      mime_type: 'application/pdf',
      project_name: prj ? prj.name : '',
      company_name: comp ? comp.name : '',
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Document Metadata' : 'Upload Protocol or Agreement Document'}
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Document Title *</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. MedGenome Liquid Biopsy Specimen SOP"
            className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              errors.title ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {errors.title && <p className="text-rose-500 text-[10px] mt-0.5">{errors.title}</p>}
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">File Name *</label>
          <input
            type="text"
            value={formData.file_name}
            onChange={(e) => setFormData({ ...formData, file_name: e.target.value })}
            placeholder="e.g. MedGenome_Specimen_SOP_v2.pdf"
            className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono ${
              errors.file_name ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {errors.file_name && <p className="text-rose-500 text-[10px] mt-0.5">{errors.file_name}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Document Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="Technical">Technical</option>
              <option value="Protocol">Protocol</option>
              <option value="Agreement">Agreement</option>
              <option value="Contract">Contract</option>
              <option value="Proposal">Proposal</option>
              <option value="Brochure">Brochure</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Uploaded By</label>
            <input
              type="text"
              value={formData.uploaded_by}
              onChange={(e) => setFormData({ ...formData, uploaded_by: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Associated Project</label>
            <select
              value={formData.project_id}
              onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="">None / General</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Associated Company</label>
            <select
              value={formData.company_id}
              onChange={(e) => setFormData({ ...formData, company_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="">None / General</option>
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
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
            {initialData ? 'Save Changes' : 'Upload File'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
