import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Building2,
  FolderKanban,
  FileSpreadsheet,
  Edit,
  Trash2,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { exportToCSV } from '../../utils/exportUtils';

export function SalesRevenueView({
  opportunities,
  companies,
  projects,
  products,
  onOpenAdd,
  onOpenEdit,
  onDeleteOpportunity,
  onAddOpportunity,
  onSelectCompany,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newOpp, setNewOpp] = useState({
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

  const filteredOpportunities = opportunities.filter(opp => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        opp.deal_title?.toLowerCase().includes(q) ||
        opp.company_name?.toLowerCase().includes(q) ||
        opp.opportunity_id?.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (selectedProject && opp.project_id !== selectedProject) return false;
    if (selectedStatus && opp.deal_status !== selectedStatus) return false;
    return true;
  });

  const totalExpectedRevenue = filteredOpportunities.reduce((s, o) => s + (Number(o.expected_annual_revenue) || 0), 0);
  const totalActualCollected = filteredOpportunities.reduce((s, o) => s + (Number(o.actual_revenue_collected) || 0), 0);
  const totalExpectedCommission = filteredOpportunities.reduce((s, o) => s + (Number(o.expected_jai_commission) || 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newOpp.deal_title.trim()) return;

    const comp = companies.find(c => c.id === newOpp.company_id);
    const prj = projects.find(p => p.id === newOpp.project_id);
    const prod = products.find(p => p.id === newOpp.product_id);

    onAddOpportunity({
      ...newOpp,
      company_name: comp ? comp.name : '',
      project_name: prj ? prj.name : '',
      product_name: prod ? prod.name : '',
    });

    setIsModalOpen(false);
  };

  const handleExport = () => {
    const data = filteredOpportunities.map(o => ({
      'Opportunity ID': o.opportunity_id,
      'Deal Title': o.deal_title,
      'Company': o.company_name,
      'Project': o.project_name,
      'Product': o.product_name,
      'Est. Monthly Volume': o.estimated_monthly_volume,
      'Selling Price USD': o.selling_price_usd,
      'Expected Annual Revenue USD': o.expected_annual_revenue,
      'Actual Collected USD': o.actual_revenue_collected,
      'Commission %': o.commission_percentage,
      'Jai Commission USD': o.expected_jai_commission,
      'Deal Status': o.deal_status,
      'Payment Status': o.payment_status,
      'Target Close': o.target_close_date || '',
    }));
    exportToCSV(data, 'JaiGroup_Sales_Revenue_Pipeline');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>Sales & Revenue Management</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200">
              {filteredOpportunities.length} Deals
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Commercial deals, annual diagnostic test volume forecasts, actual invoicing, and Jai Group commission tracking
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export Pipeline</span>
          </button>

          <button
            onClick={() => (onOpenAdd ? onOpenAdd() : setIsModalOpen(true))}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>New Opportunity</span>
          </button>
        </div>
      </div>

      {/* Top Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Expected Annual B2B Pipeline
          </span>
          <h3 className="text-2xl font-black text-slate-900">
            ${totalExpectedRevenue.toLocaleString()} USD
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Across all active commercial opportunities</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Actual Invoiced & Collected
          </span>
          <h3 className="text-2xl font-black text-emerald-600">
            ${totalActualCollected.toLocaleString()} USD
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Verified partner revenues to date</p>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-xl p-5 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200 block mb-1">
            Expected Jai Group Commission (15%)
          </span>
          <h3 className="text-2xl font-black text-emerald-400">
            ${totalExpectedCommission.toLocaleString()} USD
          </h3>
          <p className="text-xs text-blue-200 mt-1 font-medium">Contracted brokerage & management return</p>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search deal title, lab name..."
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
              <option key={p.id} value={p.id}>{p.principal_company}: {p.name.substring(0, 24)}...</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Deal Stages</option>
            <option value="Prospecting">Prospecting</option>
            <option value="Qualification">Qualification</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Technical Evaluation">Technical Evaluation</option>
            <option value="Contract Negotiation">Contract Negotiation</option>
            <option value="Closed Won">Closed Won</option>
            <option value="Closed Lost">Closed Lost</option>
          </select>
        </div>
      </div>

      {/* Opportunities Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap">
                <th className="py-3.5 px-4 min-w-[220px]">Deal Title & Lab</th>
                <th className="py-3.5 px-4 min-w-[180px]">Project & Assay</th>
                <th className="py-3.5 px-4 min-w-[120px]">Monthly Vol</th>
                <th className="py-3.5 px-4 min-w-[150px]">Expected Annual</th>
                <th className="py-3.5 px-4 min-w-[130px]">Actual Collected</th>
                <th className="py-3.5 px-4 min-w-[130px]">Jai Comm.</th>
                <th className="py-3.5 px-4 min-w-[140px]">Stage</th>
                <th className="py-3.5 px-4 min-w-[120px]">Target Close</th>
                <th className="py-3.5 px-4 min-w-[90px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOpportunities.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-slate-400">
                    No deals match current filters
                  </td>
                </tr>
              ) : (
                filteredOpportunities.map((opp) => (
                  <tr key={opp.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-4 px-4 min-w-[220px]">
                      <span className="font-mono text-[10px] font-bold text-slate-500 block mb-0.5">
                        {opp.opportunity_id}
                      </span>
                      <p className="font-bold text-slate-900 text-sm leading-snug">{opp.deal_title}</p>
                      <p 
                        className="text-[11px] text-blue-600 font-semibold hover:underline cursor-pointer mt-0.5"
                        onClick={() => {
                          const comp = companies.find(c => c.id === opp.company_id);
                          if (comp) onSelectCompany(comp);
                        }}
                      >
                        {opp.company_name}
                      </p>
                    </td>

                    <td className="py-4 px-4 min-w-[180px]">
                      <p className="font-semibold text-slate-800">{opp.project_name}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">{opp.product_name}</p>
                    </td>

                    <td className="py-4 px-4 min-w-[120px] font-bold text-slate-800 whitespace-nowrap">
                      {opp.estimated_monthly_volume} tests/mo
                    </td>

                    <td className="py-4 px-4 min-w-[150px] font-black text-slate-900 text-sm whitespace-nowrap">
                      ${Number(opp.expected_annual_revenue).toLocaleString()}
                    </td>

                    <td className="py-4 px-4 min-w-[130px] font-bold text-emerald-600 whitespace-nowrap">
                      ${Number(opp.actual_revenue_collected).toLocaleString()}
                    </td>

                    <td className="py-4 px-4 min-w-[130px] whitespace-nowrap">
                      <span className="font-bold text-blue-700 block">
                        ${Number(opp.expected_jai_commission).toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">({opp.commission_percentage}%)</span>
                    </td>

                    <td className="py-4 px-4 min-w-[140px] whitespace-nowrap">
                      <StatusBadge status={opp.deal_status} />
                    </td>

                    <td className="py-4 px-4 min-w-[120px] text-slate-600 font-medium whitespace-nowrap">
                      {opp.target_close_date || '—'}
                    </td>

                    <td className="py-4 px-4 min-w-[90px] text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        {onOpenEdit && (
                          <button
                            onClick={() => onOpenEdit(opp)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                            title="Edit Deal"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        {onDeleteOpportunity && (
                          <button
                            onClick={() => onDeleteOpportunity(opp)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Delete Deal"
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

      {/* Opportunity Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Commercial Diagnostic Opportunity"
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Deal Title *</label>
            <input
              type="text"
              value={newOpp.deal_title}
              onChange={(e) => setNewOpp({ ...newOpp, deal_title: e.target.value })}
              placeholder="e.g. Dasa OncoScreen 500 Master Reference Agreement"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Partner Laboratory</label>
              <select
                value={newOpp.company_id}
                onChange={(e) => setNewOpp({ ...newOpp, company_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Project</label>
              <select
                value={newOpp.project_id}
                onChange={(e) => setNewOpp({ ...newOpp, project_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Diagnostic Product</label>
              <select
                value={newOpp.product_id}
                onChange={(e) => setNewOpp({ ...newOpp, product_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Est. Monthly Test Volume</label>
              <input
                type="number"
                value={newOpp.estimated_monthly_volume}
                onChange={(e) => setNewOpp({ ...newOpp, estimated_monthly_volume: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Selling Price ($ USD)</label>
              <input
                type="number"
                value={newOpp.selling_price_usd}
                onChange={(e) => setNewOpp({ ...newOpp, selling_price_usd: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Jai Commission (%)</label>
              <input
                type="number"
                value={newOpp.commission_percentage}
                onChange={(e) => setNewOpp({ ...newOpp, commission_percentage: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Deal Stage</label>
              <select
                value={newOpp.deal_status}
                onChange={(e) => setNewOpp({ ...newOpp, deal_status: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Prospecting">Prospecting</option>
                <option value="Qualification">Qualification</option>
                <option value="Proposal Sent">Proposal Sent</option>
                <option value="Technical Evaluation">Technical Evaluation</option>
                <option value="Contract Negotiation">Contract Negotiation</option>
                <option value="Closed Won">Closed Won</option>
                <option value="Closed Lost">Closed Lost</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Payment Status</label>
              <select
                value={newOpp.payment_status}
                onChange={(e) => setNewOpp({ ...newOpp, payment_status: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Pending">Pending</option>
                <option value="Invoiced">Invoiced</option>
                <option value="Partially Paid">Partially Paid</option>
                <option value="Paid in Full">Paid in Full</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Target Close Date</label>
              <input
                type="date"
                value={newOpp.target_close_date}
                onChange={(e) => setNewOpp({ ...newOpp, target_close_date: e.target.value })}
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
              Create Commercial Opportunity
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
