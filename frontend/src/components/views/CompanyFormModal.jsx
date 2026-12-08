import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { AlertTriangle, Building2, CheckCircle2 } from 'lucide-react';

export function CompanyFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  countries = [],
  checkDuplicates,
}) {
  const [formData, setFormData] = useState({
    name: '',
    country: 'Brazil',
    state_region: '',
    city: '',
    website: '',
    linkedin_url: '',
    company_type: 'Diagnostic Laboratory',
    services: '',
    diagnostic_specializations: '',
    genetic_testing_capability: false,
    ngs_capability: false,
    molecular_diagnostics_capability: false,
    oncology_testing_capability: false,
    pathology_services: false,
    sample_processing_capability: true,
    in_house_laboratory: 'Yes',
    outsourcing_capability: true,
    accreditations: 'ISO 15189',
    contact_person: '',
    designation: '',
    email: '',
    phone_whatsapp: '',
    linkedin_profile: '',
    lead_source: 'Direct Outreach',
    relationship_status: 'Not Contacted',
    assigned_employee: 'Carlos Mendoza',
    remarks: '',
  });

  const [duplicates, setDuplicates] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        services: (initialData.services || []).join(', '),
        diagnostic_specializations: (initialData.diagnostic_specializations || []).join(', '),
        accreditations: (initialData.accreditations_certifications || []).join(', '),
      });
      setDuplicates([]);
    } else {
      setFormData({
        name: '',
        country: 'Brazil',
        state_region: '',
        city: '',
        website: '',
        linkedin_url: '',
        company_type: 'Diagnostic Laboratory',
        services: '',
        diagnostic_specializations: 'NGS, Molecular Diagnostics',
        genetic_testing_capability: false,
        ngs_capability: false,
        molecular_diagnostics_capability: false,
        oncology_testing_capability: false,
        pathology_services: false,
        sample_processing_capability: true,
        in_house_laboratory: 'Yes',
        outsourcing_capability: true,
        accreditations: 'ISO 15189',
        contact_person: '',
        designation: '',
        email: '',
        phone_whatsapp: '',
        linkedin_profile: '',
        lead_source: 'Direct Outreach',
        relationship_status: 'Not Contacted',
        assigned_employee: 'Carlos Mendoza',
        remarks: '',
      });
      setDuplicates([]);
    }
    setErrors({});
  }, [initialData, isOpen]);

  // Live duplicate check
  const handleNameChange = (val) => {
    setFormData(prev => ({ ...prev, name: val }));
    if (!initialData && val.length > 2 && checkDuplicates) {
      const dupes = checkDuplicates(val, formData.city, formData.country);
      setDuplicates(dupes);
    } else {
      setDuplicates([]);
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Company name is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    if (!formData.country) errs.country = 'Country is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...formData,
      services: formData.services
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
      diagnostic_specializations: formData.diagnostic_specializations
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
      accreditations_certifications: formData.accreditations
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Company: ${initialData.name}` : 'Add Master Diagnostic Company'}
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 text-xs">
        {/* Duplicate Warning */}
        {duplicates.length > 0 && (
          <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-900">Potential Duplicate Company Identified!</p>
              <p className="text-amber-800 text-[11px] mt-0.5">
                Existing record found: <strong>{duplicates[0].name}</strong> ({duplicates[0].country}, {duplicates[0].city}) ID: {duplicates[0].company_id}. 
                Remember: Each company must exist only once in the master database.
              </p>
            </div>
          </div>
        )}

        {/* 1. Core Identification */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200">
            1. Core Identification
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Laboratorios Diagnósticos de América"
                className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  errors.name ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {errors.name && <p className="text-rose-500 text-[10px] mt-0.5">{errors.name}</p>}
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Type *</label>
              <select
                value={formData.company_type}
                onChange={(e) => setFormData({ ...formData, company_type: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Diagnostic Laboratory">Diagnostic Laboratory</option>
                <option value="Reference Laboratory">Reference Laboratory</option>
                <option value="Genetic Testing Company">Genetic Testing Company</option>
                <option value="Hospital Laboratory">Hospital Laboratory</option>
                <option value="Pathology Laboratory">Pathology Laboratory</option>
                <option value="Specialty Clinic">Specialty Clinic</option>
                <option value="Distributor / Channel Partner">Distributor / Channel Partner</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Country *</label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {countries.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">State / Region</label>
              <input
                type="text"
                value={formData.state_region}
                onChange={(e) => setFormData({ ...formData, state_region: e.target.value })}
                placeholder="e.g. São Paulo, CDMX"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g. Bogotá"
                className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  errors.city ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {errors.city && <p className="text-rose-500 text-[10px] mt-0.5">{errors.city}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Website URL</label>
              <input
                type="text"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company LinkedIn URL</label>
              <input
                type="text"
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                placeholder="https://linkedin.com/company/..."
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* 2. Structured Laboratory Capabilities */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200">
            2. Structured Laboratory Capabilities & Infrastructure
          </h4>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.ngs_capability}
                onChange={(e) => setFormData({ ...formData, ngs_capability: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-slate-700">NGS Capability</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.genetic_testing_capability}
                onChange={(e) => setFormData({ ...formData, genetic_testing_capability: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-slate-700">Genetic Testing</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.molecular_diagnostics_capability}
                onChange={(e) => setFormData({ ...formData, molecular_diagnostics_capability: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-slate-700">Molecular Diagnostics</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.oncology_testing_capability}
                onChange={(e) => setFormData({ ...formData, oncology_testing_capability: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-slate-700">Oncology Testing</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.pathology_services}
                onChange={(e) => setFormData({ ...formData, pathology_services: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-slate-700">Pathology Services</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.sample_processing_capability}
                onChange={(e) => setFormData({ ...formData, sample_processing_capability: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-slate-700">Sample Processing</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">In-house Laboratory</label>
              <select
                value={formData.in_house_laboratory}
                onChange={(e) => setFormData({ ...formData, in_house_laboratory: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Yes">Yes (Operational Facility)</option>
                <option value="No">No (Outsourcing Center)</option>
                <option value="Unknown">Unknown (Verification Needed)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Accreditations & Certifications</label>
              <input
                type="text"
                value={formData.accreditations}
                onChange={(e) => setFormData({ ...formData, accreditations: e.target.value })}
                placeholder="e.g. CAP, CLIA, ISO 15189, PALC"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Services Offered (Comma-separated)</label>
            <input
              type="text"
              value={formData.services}
              onChange={(e) => setFormData({ ...formData, services: e.target.value })}
              placeholder="e.g. Genetic testing, pathology, oncology screening"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Diagnostic Specializations (Comma-separated)</label>
            <input
              type="text"
              value={formData.diagnostic_specializations}
              onChange={(e) => setFormData({ ...formData, diagnostic_specializations: e.target.value })}
              placeholder="e.g. NGS, Somatic Oncology, Liquid Biopsy, Rare Diseases"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* 3. Primary Contact & CRM */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200">
            3. Key Contact & Account Status
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Contact Person</label>
              <input
                type="text"
                value={formData.contact_person}
                onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                placeholder="e.g. Dr. Alejandro Gómez"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Designation</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                placeholder="e.g. Medical Director"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contact@lab.com"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
              <input
                type="text"
                value={formData.phone_whatsapp}
                onChange={(e) => setFormData({ ...formData, phone_whatsapp: e.target.value })}
                placeholder="+55 11 98765-4321"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Relationship Status</label>
              <select
                value={formData.relationship_status}
                onChange={(e) => setFormData({ ...formData, relationship_status: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Not Contacted">Not Contacted</option>
                <option value="Contacted">Contacted</option>
                <option value="In Discussion">In Discussion</option>
                <option value="Evaluating Proposal">Evaluating Proposal</option>
                <option value="Active Partner">Active Partner</option>
                <option value="Inactive Partner">Inactive Partner</option>
                <option value="Dormant">Dormant</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Assigned Jai Group Employee</label>
              <input
                type="text"
                value={formData.assigned_employee}
                onChange={(e) => setFormData({ ...formData, assigned_employee: e.target.value })}
                placeholder="Carlos Mendoza"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Internal Remarks & Notes</label>
            <textarea
              rows={2}
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              placeholder="Commercial priorities, sequencer equipment on premise, shipment restrictions..."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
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
            {initialData ? 'Update Company' : 'Save Company to Master'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
