import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';

export function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  projects = [],
}) {
  const [formData, setFormData] = useState({
    name: '',
    project_id: projects[0]?.id || '',
    diagnostic_category: 'Somatic Oncology & Liquid Biopsy',
    clinical_application: '',
    testing_methodology: '',
    turnaround_time: '14 calendar days',
    sample_type: 'FFPE Tissue Block / Streck cfDNA Blood',
    pricing_usd: 1500,
    partner_pricing_usd: 1000,
    target_customers: 'Oncology reference laboratories, Cancer Centers',
    target_countries: 'Brazil, Mexico, Colombia, Chile, Argentina',
    product_status: 'Active',
    regulatory_info: 'CAP & CLIA certified clinical report',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        target_countries: (initialData.target_countries || []).join(', '),
      });
    } else {
      setFormData({
        name: '',
        project_id: projects[0]?.id || '',
        diagnostic_category: 'Somatic Oncology & Liquid Biopsy',
        clinical_application: '',
        testing_methodology: '',
        turnaround_time: '14 calendar days',
        sample_type: 'FFPE Tissue Block / Streck cfDNA Blood',
        pricing_usd: 1500,
        partner_pricing_usd: 1000,
        target_customers: 'Oncology reference laboratories, Cancer Centers',
        target_countries: 'Brazil, Mexico, Colombia, Chile, Argentina',
        product_status: 'Active',
        regulatory_info: 'CAP & CLIA certified clinical report',
      });
    }
    setErrors({});
  }, [initialData, isOpen, projects]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Product name is required';
    if (!formData.project_id) errs.project_id = 'Project association is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...formData,
      pricing_usd: Number(formData.pricing_usd),
      partner_pricing_usd: Number(formData.partner_pricing_usd),
      target_countries: formData.target_countries.split(',').map(s => s.trim()).filter(Boolean),
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Test: ${initialData.name}` : 'Add Diagnostic Test / Product'}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Diagnostic Test Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. OncoScreen 500 Comprehensive Solid Tumor Panel"
            className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              errors.name ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {errors.name && <p className="text-rose-500 text-[10px] mt-0.5">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Associated Project *</label>
            <select
              value={formData.project_id}
              onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Diagnostic Category</label>
            <select
              value={formData.diagnostic_category}
              onChange={(e) => setFormData({ ...formData, diagnostic_category: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="Somatic Oncology & Liquid Biopsy">Somatic Oncology & Liquid Biopsy</option>
              <option value="Hereditary Cancer Diagnostics">Hereditary Cancer Diagnostics</option>
              <option value="Whole Exome & Genome Sequencing">Whole Exome & Genome Sequencing</option>
              <option value="Reproductive Genetics & NIPT">Reproductive Genetics & NIPT</option>
              <option value="Molecular Infectious Diseases">Molecular Infectious Diseases</option>
              <option value="Pharmacogenomics (PGx)">Pharmacogenomics (PGx)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Clinical Application & Target Genes</label>
          <textarea
            rows={2}
            value={formData.clinical_application}
            onChange={(e) => setFormData({ ...formData, clinical_application: e.target.value })}
            placeholder="Clinical utility, indications, targeted mutations..."
            className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Testing Methodology & Sequencing Chemistry</label>
          <input
            type="text"
            value={formData.testing_methodology}
            onChange={(e) => setFormData({ ...formData, testing_methodology: e.target.value })}
            placeholder="e.g. Illumina NovaSeq 6000 500x mean coverage, hybrid-capture chemistry"
            className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Sample Type & Volume</label>
            <input
              type="text"
              value={formData.sample_type}
              onChange={(e) => setFormData({ ...formData, sample_type: e.target.value })}
              placeholder="e.g. 2x 10mL Streck cfDNA Blood Tubes"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Turnaround Time (TAT)</label>
            <input
              type="text"
              value={formData.turnaround_time}
              onChange={(e) => setFormData({ ...formData, turnaround_time: e.target.value })}
              placeholder="e.g. 10 calendar days"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Partner B2B Price ($ USD)</label>
            <input
              type="number"
              value={formData.partner_pricing_usd}
              onChange={(e) => setFormData({ ...formData, partner_pricing_usd: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Standard List Price ($ USD)</label>
            <input
              type="number"
              value={formData.pricing_usd}
              onChange={(e) => setFormData({ ...formData, pricing_usd: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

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
            Save Diagnostic Test
          </button>
        </div>
      </form>
    </Modal>
  );
}
