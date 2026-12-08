import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Building2,
  FolderKanban,
  Users2,
  CheckCircle2,
  TrendingUp,
  FileText,
  Clock,
} from 'lucide-react';
import { exportToCSV, exportToExcel } from '../../utils/exportUtils';

export function ReportsView({
  companies,
  projects,
  companyProjects,
  opportunities,
}) {
  const [downloadFormat, setDownloadFormat] = useState('excel'); // excel, csv

  // Report 1: Full LATAM Master Database
  const handleExportMaster = () => {
    const data = companies.map(c => ({
      'Company ID': c.company_id,
      'Name': c.name,
      'Country': c.country,
      'City': c.city,
      'Type': c.company_type,
      'Website': c.website || '',
      'Specializations': (c.diagnostic_specializations || []).join('; '),
      'NGS': c.ngs_capability ? 'Yes' : 'No',
      'Genetic Testing': c.genetic_testing_capability ? 'Yes' : 'No',
      'Molecular Diagnostics': c.molecular_diagnostics_capability ? 'Yes' : 'No',
      'Oncology': c.oncology_testing_capability ? 'Yes' : 'No',
      'Pathology': c.pathology_services ? 'Yes' : 'No',
      'In-House Lab': c.in_house_laboratory,
      'Certifications': (c.accreditations_certifications || []).join('; '),
      'Primary Contact': c.contact_person || '',
      'Email': c.email || '',
      'Phone': c.phone_whatsapp || '',
      'Status': c.relationship_status,
      'Assigned Employee': c.assigned_employee || '',
      'Last Contact': c.last_contact_date || '',
    }));

    if (downloadFormat === 'excel') {
      exportToExcel(data, 'JaiGroup_LATAM_Master_Companies');
    } else {
      exportToCSV(data, 'JaiGroup_LATAM_Master_Companies');
    }
  };

  // Report 2: Uncontacted Prospect Target List
  const handleExportUncontacted = () => {
    const data = companies.filter(c => c.relationship_status === 'Not Contacted').map(c => ({
      'Company ID': c.company_id,
      'Name': c.name,
      'Country': c.country,
      'City': c.city,
      'Type': c.company_type,
      'Website': c.website || '',
      'Contact Person': c.contact_person || '',
      'Email': c.email || '',
      'Phone': c.phone_whatsapp || '',
      'Specializations': (c.diagnostic_specializations || []).join('; '),
      'Assigned Employee': c.assigned_employee || '',
      'Remarks': c.remarks || '',
    }));

    if (downloadFormat === 'excel') {
      exportToExcel(data, 'JaiGroup_Uncontacted_Target_Prospects');
    } else {
      exportToCSV(data, 'JaiGroup_Uncontacted_Target_Prospects');
    }
  };

  // Report 3: Project-wise Mappings & Scores
  const handleExportMappings = () => {
    const data = companyProjects.map(cp => ({
      'Relationship ID': cp.id,
      'Company Name': cp.company_name,
      'Country': cp.company_country,
      'Project Name': cp.project_name,
      'Match Score (%)': cp.match_score,
      'Match Priority': cp.match_priority,
      'Approved for Outreach': cp.is_approved ? 'Yes' : 'No',
      'Outreach Status': cp.outreach_status,
      'Commercial Status': cp.commercial_status,
      'Assigned Employee': cp.assigned_employee || '',
      'Recommendation Summary': cp.match_explanation?.recommendation_summary || '',
      'Recommended Action': cp.match_explanation?.recommended_next_action || '',
    }));

    if (downloadFormat === 'excel') {
      exportToExcel(data, 'JaiGroup_Project_Automated_Mappings');
    } else {
      exportToCSV(data, 'JaiGroup_Project_Automated_Mappings');
    }
  };

  // Report 4: Revenue & Commission Pipeline
  const handleExportRevenue = () => {
    const data = opportunities.map(o => ({
      'Opportunity ID': o.opportunity_id,
      'Deal Title': o.deal_title,
      'Company': o.company_name,
      'Project': o.project_name,
      'Product': o.product_name,
      'Monthly Volume': o.estimated_monthly_volume,
      'Selling Price USD': o.selling_price_usd,
      'Expected Annual Revenue USD': o.expected_annual_revenue,
      'Actual Collected USD': o.actual_revenue_collected,
      'Commission %': o.commission_percentage,
      'Expected Commission USD': o.expected_jai_commission,
      'Deal Status': o.deal_status,
      'Payment Status': o.payment_status,
    }));

    if (downloadFormat === 'excel') {
      exportToExcel(data, 'JaiGroup_Revenue_Commissions_Report');
    } else {
      exportToCSV(data, 'JaiGroup_Revenue_Commissions_Report');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-blue-600" />
            <span>Reports & Intelligence Export Center</span>
          </h2>
          <p className="text-xs text-slate-500">
            Generate and download formatted data packages for executive committee reviews and partner communications
          </p>
        </div>

        {/* Format Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 font-semibold">Preferred Export Format:</span>
          <div className="inline-flex rounded-lg border border-slate-300 p-0.5 bg-white shadow-sm">
            <button
              onClick={() => setDownloadFormat('excel')}
              className={`px-3 py-1 rounded font-semibold transition ${
                downloadFormat === 'excel' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Excel (.xlsx)
            </button>
            <button
              onClick={() => setDownloadFormat('csv')}
              className={`px-3 py-1 rounded font-semibold transition ${
                downloadFormat === 'csv' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              CSV (.csv)
            </button>
          </div>
        </div>
      </div>

      {/* Reports Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Report 1 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Master LATAM Diagnostic Companies</h3>
                <span className="text-[11px] text-slate-400">{companies.length} Total records with capabilities</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Complete master database containing all laboratories, in-house capabilities (NGS, oncology, genetics), accreditations (CAP, CLIA, ISO), and executive contact information across all LATAM territories.
            </p>
          </div>
          <button
            onClick={handleExportMaster}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Master Directory ({downloadFormat.toUpperCase()})</span>
          </button>
        </div>

        {/* Report 2 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                <Users2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Uncontacted Target Prospects</h3>
                <span className="text-[11px] text-slate-400">
                  {companies.filter(c => c.relationship_status === 'Not Contacted').length} Laboratories ready for outreach
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Filtered prospect batch of laboratories and diagnostic centers not yet approached by Jai Group. Ideal for initiating cold outreach campaigns, telephone qualifications, and LinkedIn connections.
            </p>
          </div>
          <button
            onClick={handleExportUncontacted}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Prospect Batch ({downloadFormat.toUpperCase()})</span>
          </button>
        </div>

        {/* Report 3 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <FolderKanban className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Project-wise Mapping & Algorithmic Scores</h3>
                <span className="text-[11px] text-slate-400">{companyProjects.length} Evaluated relationships</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Detailed export of all automated company-project matches, including deterministic 0-100 scores, category breakdowns (High/Potential/Low), approved status, and specific recommendation justifications.
            </p>
          </div>
          <button
            onClick={handleExportMappings}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Mapping Matrix ({downloadFormat.toUpperCase()})</span>
          </button>
        </div>

        {/* Report 4 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Sales, Revenue & Commission Forecast</h3>
                <span className="text-[11px] text-slate-400">{opportunities.length} B2B Deals in pipeline</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Financial breakdown displaying forecasted test volumes, gross expected revenue, actual invoices collected, and calculated Jai Group commissions (15%) for executive reporting.
            </p>
          </div>
          <button
            onClick={handleExportRevenue}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Financial Report ({downloadFormat.toUpperCase()})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
