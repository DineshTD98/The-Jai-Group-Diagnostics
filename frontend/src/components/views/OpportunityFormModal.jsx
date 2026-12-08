import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';

export function OpportunityFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  companies = [],
  projects = [],
  products = [],
}) {
  const [formData, setFormData] = useState({
    company_id: companies[0]?.id || '',
    project_id: projects[0]?.id || '',
    product_id: products[0]?.id || '',
    deal_title: '',
    estimated_monthly_volume: 20,
    selling_price_usd: 1400,
    partner_price_usd: 950,
    commission_percentage: 15,
    deal_status: 'Proposal Sent',
    payment_status: 'Pending',
    target_close_date: '2026-04-30',
    assigned_employee: 'Carlos Mendoza',
    remarks: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        company_id: initialData.company_id || companies[0]?.id || '',
        project_id: initialData.project_id || projects[0]?.id || '',
        product_id: initialData.product_id || products[0]?.id || '',
      });
    } else {
      setFormData({
        company_id: companies[0]?.id || '',
        project_id: projects[0]?.id || '',
        product_id: products[0]?.id || '',
        deal_title: '',
        estimated_monthly_volume: 20,
        selling_price_usd: 1400,
        partner_price_usd: 950,
        commission_percentage: 15,
        deal_status: 'Proposal Sent',
        payment_status: 'Pending',
        target_close_date: '2026-04-30',
        assigned_employee: 'Carlos Mendoza',
        remarks: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen, companies, projects, products]);

  const validate = () => {
    const errs = {};
    if (!formData.deal_title.trim()) errs.deal_title = 'Deal title is required';
    if (!formData.company_id) errs.company_id = 'Company is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const comp = companies.find(c => c.id === formData.company_id);
    const prj = projects.find(p => p.id === formData.project_id);
    const prod = products.find(p => p.id === formData.product_id);

    const estVol = Number(formData.estimated_monthly_volume) || 0;
    const sellPrice = Number(formData.selling_price_usd) || 0;
    const commPct = Number(formData.commission_percentage) || 15;
    const expAnnualRev = estVol * sellPrice * 12;
    const expCommission = (expAnnualRev * commPct) / 100;

    onSubmit({
      ...formData,
      company_name: comp ? comp.name : '',
      project_name: prj ? prj.name : '',
      product_name: prod ? prod.name : '',
      estimated_monthly_volume: estVol,
      selling_price_usd: sellPrice,
      partner_price_usd: Number(formData.partner_price_usd) || 0,
      commission_percentage: commPct,
      expected_annual_revenue: expAnnualRev,
      expected_jai_commission: expCommission,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Commercial Deal & Forecast' : 'Create Commercial Deal & Opportunity'}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Deal Title *</label>
          <input
            type="text"
            value={formData.deal_title}
            onChange={(e) => setFormData({ ...formData, deal_title: e.target.value })}
            placeholder="e.g. Dasa Solid Tumor Send-out Agreement"
            className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              errors.deal_title ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {errors.deal_title && <p className="text-rose-500 text-[10px] mt-0.5">{errors.deal_title}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Partner Laboratory *</label>
            <select
              value={formData.company_id}
              onChange={(e) => setFormData({ ...formData, company_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Diagnostic Project</label>
            <select
              value={formData.project_id}
              onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Assay / Product</label>
            <select
              value={formData.product_id}
              onChange={(e) => setFormData({ ...formData, product_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Est. Monthly Volume (Tests)</label>
            <input
              type="number"
              value={formData.estimated_monthly_volume}
              onChange={(e) => setFormData({ ...formData, estimated_monthly_volume: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Selling Price (USD / Test)</label>
            <input
              type="number"
              value={formData.selling_price_usd}
              onChange={(e) => setFormData({ ...formData, selling_price_usd: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Jai Commission %</label>
            <input
              type="number"
              value={formData.commission_percentage}
              onChange={(e) => setFormData({ ...formData, commission_percentage: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Deal Pipeline Status</label>
            <select
              value={formData.deal_status}
              onChange={(e) => setFormData({ ...formData, deal_status: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="Prospecting">Prospecting</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Contract In Review">Contract In Review</option>
              <option value="MoU Signed">MoU Signed</option>
              <option value="Active Commercial Partner">Active Commercial Partner</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Payment Status</label>
            <select
              value={formData.payment_status}
              onChange={(e) => setFormData({ ...formData, payment_status: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="Pending">Pending</option>
              <option value="Invoiced">Invoiced</option>
              <option value="Partially Paid">Partially Paid</option>
              <option value="Paid">Paid</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Target Close Date</label>
            <input
              type="date"
              value={formData.target_close_date}
              onChange={(e) => setFormData({ ...formData, target_close_date: e.target.value })}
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
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs transition"
          >
            {initialData ? 'Save Changes' : 'Create Deal'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
