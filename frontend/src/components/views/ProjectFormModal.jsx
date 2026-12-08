import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { FolderKanban } from 'lucide-react';

export function ProjectFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  countries = [],
}) {
  const [formData, setFormData] = useState({
    name: '',
    principal_company: '',
    description: '',
    website: '',
    project_manager: 'Carlos Mendoza',
    start_date: new Date().toISOString().split('T')[0],
    project_status: 'Active',
    diagnostic_categories: 'NGS, Oncology, Genetics',
    target_countries: 'Brazil, Mexico, Colombia, Chile',
    target_company_types: 'Diagnostic Laboratory, Reference Laboratory',
    required_ngs: true,
    required_genetic: true,
    required_molecular: true,
    required_oncology: true,
    required_pathology: false,
    required_sample_processing: true,
    required_in_house: true,
    sample_requirements: 'FFPE tissue blocks/slides (>=20% tumor content), Streck cfDNA blood tubes',
    technical_requirements: 'NGS extraction capabilities, international cold-chain logistics',
    regulatory_requirements: 'National health authority clearance (ANVISA, COFEPRIS, INVIMA)',
    commercial_requirements: '15% Jai Group commission on gross test sales',
    weight_specialization: 25,
    weight_capabilities: 25,
    weight_products: 20,
    weight_country: 10,
    weight_previous_interest: 10,
    weight_relationship: 10,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        diagnostic_categories: (initialData.diagnostic_categories || []).join(', '),
        target_countries: (initialData.target_countries || []).join(', '),
        target_company_types: (initialData.target_company_types || []).join(', '),
        required_ngs: initialData.required_laboratory_capabilities?.ngs ?? true,
        required_genetic: initialData.required_laboratory_capabilities?.genetic_testing ?? true,
        required_molecular: initialData.required_laboratory_capabilities?.molecular ?? true,
        required_oncology: initialData.required_laboratory_capabilities?.oncology ?? true,
        required_pathology: initialData.required_laboratory_capabilities?.pathology ?? false,
        required_sample_processing: initialData.required_laboratory_capabilities?.sample_processing ?? true,
        required_in_house: initialData.required_laboratory_capabilities?.in_house_lab_required ?? true,
        weight_specialization: initialData.weights?.weight_specialization ?? 25,
        weight_capabilities: initialData.weights?.weight_capabilities ?? 25,
        weight_products: initialData.weights?.weight_products ?? 20,
        weight_country: initialData.weights?.weight_country ?? 10,
        weight_previous_interest: initialData.weights?.weight_previous_interest ?? 10,
        weight_relationship: initialData.weights?.weight_relationship ?? 10,
      });
    } else {
      setFormData({
        name: '',
        principal_company: '',
        description: '',
        website: '',
        project_manager: 'Carlos Mendoza',
        start_date: new Date().toISOString().split('T')[0],
        project_status: 'Active',
        diagnostic_categories: 'NGS, Oncology, Genetics',
        target_countries: 'Brazil, Mexico, Colombia, Chile',
        target_company_types: 'Diagnostic Laboratory, Reference Laboratory',
        required_ngs: true,
        required_genetic: true,
        required_molecular: true,
        required_oncology: true,
        required_pathology: false,
        required_sample_processing: true,
        required_in_house: true,
        sample_requirements: 'FFPE tissue blocks/slides (>=20% tumor content), Streck cfDNA blood tubes',
        technical_requirements: 'NGS extraction capabilities, international cold-chain logistics',
        regulatory_requirements: 'National health authority clearance (ANVISA, COFEPRIS, INVIMA)',
        commercial_requirements: '15% Jai Group commission on gross test sales',
        weight_specialization: 25,
        weight_capabilities: 25,
        weight_products: 20,
        weight_country: 10,
        weight_previous_interest: 10,
        weight_relationship: 10,
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Project name is required';
    if (!formData.principal_company.trim()) errs.principal_company = 'Principal company is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...formData,
      diagnostic_categories: formData.diagnostic_categories.split(',').map(s => s.trim()).filter(Boolean),
      target_countries: formData.target_countries.split(',').map(s => s.trim()).filter(Boolean),
      target_company_types: formData.target_company_types.split(',').map(s => s.trim()).filter(Boolean),
      required_laboratory_capabilities: {
        ngs: formData.required_ngs,
        genetic_testing: formData.required_genetic,
        molecular: formData.required_molecular,
        oncology: formData.required_oncology,
        pathology: formData.required_pathology,
        sample_processing: formData.required_sample_processing,
        in_house_lab_required: formData.required_in_house,
      },
      weights: {
        weight_specialization: Number(formData.weight_specialization),
        weight_capabilities: Number(formData.weight_capabilities),
        weight_products: Number(formData.weight_products),
        weight_country: Number(formData.weight_country),
        weight_previous_interest: Number(formData.weight_previous_interest),
        weight_relationship: Number(formData.weight_relationship),
      }
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Project: ${initialData.name}` : 'Create New Diagnostic Project'}
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 text-xs">
        {/* Core Project Details */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200">
            1. Project Mandate & Principal Info
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Project Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. MedGenome LATAM Precision Oncology Expansion"
                className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  errors.name ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {errors.name && <p className="text-rose-500 text-[10px] mt-0.5">{errors.name}</p>}
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Diagnostic Principal / Company *</label>
              <input
                type="text"
                value={formData.principal_company}
                onChange={(e) => setFormData({ ...formData, principal_company: e.target.value })}
                placeholder="e.g. MedGenome, MicrobeDx, Veritas"
                className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  errors.principal_company ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {errors.principal_company && <p className="text-rose-500 text-[10px] mt-0.5">{errors.principal_company}</p>}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Project Description & Objectives</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Commercial strategy, product focus, test menu distribution..."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Project Manager</label>
              <input
                type="text"
                value={formData.project_manager}
                onChange={(e) => setFormData({ ...formData, project_manager: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Start Date</label>
              <input
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Project Status</label>
              <select
                value={formData.project_status}
                onChange={(e) => setFormData({ ...formData, project_status: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Planning">Planning</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Target Territories & Capabilities */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200">
            2. Scope & Laboratory Matching Criteria
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Target Countries (Comma-separated)</label>
              <input
                type="text"
                value={formData.target_countries}
                onChange={(e) => setFormData({ ...formData, target_countries: e.target.value })}
                placeholder="Brazil, Mexico, Colombia, Chile, Peru"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Diagnostic Categories (Comma-separated)</label>
              <input
                type="text"
                value={formData.diagnostic_categories}
                onChange={(e) => setFormData({ ...formData, diagnostic_categories: e.target.value })}
                placeholder="NGS, Oncology, Genetics, Exomes"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <label className="block font-bold text-slate-700 mb-2">Required Laboratory Capabilities for Matching:</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.required_ngs}
                  onChange={(e) => setFormData({ ...formData, required_ngs: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <span>Requires NGS</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.required_genetic}
                  onChange={(e) => setFormData({ ...formData, required_genetic: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <span>Requires Genetics</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.required_molecular}
                  onChange={(e) => setFormData({ ...formData, required_molecular: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <span>Requires Molecular</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.required_oncology}
                  onChange={(e) => setFormData({ ...formData, required_oncology: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <span>Requires Oncology</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.required_in_house}
                  onChange={(e) => setFormData({ ...formData, required_in_house: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <span>Requires In-House Lab</span>
              </label>
            </div>
          </div>
        </div>

        {/* Weights Tuning */}
        <div className="space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
            3. Automated Match Scoring Weights (Must total ~100%)
          </h4>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            <div>
              <label className="block text-[10px] text-slate-500 font-semibold">Specialization %</label>
              <input
                type="number"
                value={formData.weight_specialization}
                onChange={(e) => setFormData({ ...formData, weight_specialization: e.target.value })}
                className="w-full px-2 py-1 border border-slate-300 rounded text-center font-bold text-blue-700"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 font-semibold">Capabilities %</label>
              <input
                type="number"
                value={formData.weight_capabilities}
                onChange={(e) => setFormData({ ...formData, weight_capabilities: e.target.value })}
                className="w-full px-2 py-1 border border-slate-300 rounded text-center font-bold text-blue-700"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 font-semibold">Products %</label>
              <input
                type="number"
                value={formData.weight_products}
                onChange={(e) => setFormData({ ...formData, weight_products: e.target.value })}
                className="w-full px-2 py-1 border border-slate-300 rounded text-center font-bold text-blue-700"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 font-semibold">Country %</label>
              <input
                type="number"
                value={formData.weight_country}
                onChange={(e) => setFormData({ ...formData, weight_country: e.target.value })}
                className="w-full px-2 py-1 border border-slate-300 rounded text-center font-bold text-blue-700"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 font-semibold">Prev Interest %</label>
              <input
                type="number"
                value={formData.weight_previous_interest}
                onChange={(e) => setFormData({ ...formData, weight_previous_interest: e.target.value })}
                className="w-full px-2 py-1 border border-slate-300 rounded text-center font-bold text-blue-700"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 font-semibold">Relationship %</label>
              <input
                type="number"
                value={formData.weight_relationship}
                onChange={(e) => setFormData({ ...formData, weight_relationship: e.target.value })}
                className="w-full px-2 py-1 border border-slate-300 rounded text-center font-bold text-blue-700"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition"
          >
            {initialData ? 'Update Project' : 'Create Project Mandate'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
