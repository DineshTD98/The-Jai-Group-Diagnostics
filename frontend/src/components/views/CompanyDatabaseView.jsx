import React, { useState, useMemo } from 'react';
import {
  Building2,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  Linkedin,
  Copy,
  ChevronDown,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';
import { exportToCSV, exportToExcel, parseImportFile } from '../../utils/exportUtils';

export function CompanyDatabaseView({
  companies,
  countries,
  onOpenAdd,
  onOpenEdit,
  onDeleteCompany,
  onSelectCompany,
  onImportCompanies,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [requiresNgs, setRequiresNgs] = useState(false);
  const [requiresGenetic, setRequiresGenetic] = useState(false);
  const [requiresOncology, setRequiresOncology] = useState(false);
  const [requiresInHouse, setRequiresInHouse] = useState(false);

  const fileInputRef = React.useRef(null);

  const filteredCompanies = useMemo(() => {
    return companies.filter(c => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matches =
          (c.name && c.name.toLowerCase().includes(q)) ||
          (c.company_id && c.company_id.toLowerCase().includes(q)) ||
          (c.city && c.city.toLowerCase().includes(q)) ||
          (c.contact_person && c.contact_person.toLowerCase().includes(q)) ||
          (c.diagnostic_specializations || []).some(s => s.toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (selectedCountry && c.country !== selectedCountry) return false;
      if (selectedType && c.company_type !== selectedType) return false;
      if (selectedStatus && c.relationship_status !== selectedStatus) return false;
      if (requiresNgs && !c.ngs_capability) return false;
      if (requiresGenetic && !c.genetic_testing_capability) return false;
      if (requiresOncology && !c.oncology_testing_capability) return false;
      if (requiresInHouse && c.in_house_laboratory !== 'Yes') return false;
      return true;
    });
  }, [companies, searchQuery, selectedCountry, selectedType, selectedStatus, requiresNgs, requiresGenetic, requiresOncology, requiresInHouse]);

  const handleExport = (format = 'excel') => {
    const dataToExport = filteredCompanies.map(c => ({
      'Company ID': c.company_id,
      'Name': c.name,
      'Country': c.country,
      'State': c.state_region || '',
      'City': c.city,
      'Type': c.company_type,
      'Website': c.website || '',
      'Services': (c.services || []).join('; '),
      'Specializations': (c.diagnostic_specializations || []).join('; '),
      'NGS': c.ngs_capability ? 'Yes' : 'No',
      'Genetic Testing': c.genetic_testing_capability ? 'Yes' : 'No',
      'Molecular Diagnostics': c.molecular_diagnostics_capability ? 'Yes' : 'No',
      'Oncology': c.oncology_testing_capability ? 'Yes' : 'No',
      'Pathology': c.pathology_services ? 'Yes' : 'No',
      'In-House Lab': c.in_house_laboratory,
      'Certifications': (c.accreditations_certifications || []).join('; '),
      'Contact Person': c.contact_person || '',
      'Designation': c.designation || '',
      'Email': c.email || '',
      'Phone': c.phone_whatsapp || '',
      'Relationship Status': c.relationship_status,
      'Assigned Employee': c.assigned_employee || '',
      'Last Contact': c.last_contact_date || '',
      'Remarks': c.remarks || '',
    }));

    if (format === 'excel') {
      exportToExcel(dataToExport, 'JaiGroup_LATAM_Diagnostic_Companies');
    } else {
      exportToCSV(dataToExport, 'JaiGroup_LATAM_Diagnostic_Companies');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    parseImportFile(file, (importedRows) => {
      if (importedRows && importedRows.length > 0) {
        onImportCompanies(importedRows);
      }
    });
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <span>Master Company Database</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200">
              {filteredCompanies.length} of {companies.length}
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Latin American diagnostic laboratories, genetic centers, and pathology providers
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv,.xlsx,.xls"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import</span>
          </button>

          <button
            onClick={() => handleExport('excel')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Excel</span>
          </button>

          <button
            onClick={onOpenAdd}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Company</span>
          </button>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search companies, IDs, cities..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Country filter */}
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Countries (LATAM)</option>
            {countries.map(c => (
              <option key={c.id} value={c.name}>{c.name} ({c.code})</option>
            ))}
          </select>

          {/* Company Type filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Company Types</option>
            <option value="Diagnostic Laboratory">Diagnostic Laboratory</option>
            <option value="Reference Laboratory">Reference Laboratory</option>
            <option value="Genetic Testing Company">Genetic Testing Company</option>
            <option value="Hospital Laboratory">Hospital Laboratory</option>
            <option value="Pathology Laboratory">Pathology Laboratory</option>
            <option value="Distributor / Channel Partner">Distributor / Channel Partner</option>
          </select>

          {/* Relationship Status filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">All Relationship Statuses</option>
            <option value="Not Contacted">Not Contacted</option>
            <option value="Contacted">Contacted</option>
            <option value="In Discussion">In Discussion</option>
            <option value="Evaluating Proposal">Evaluating Proposal</option>
            <option value="Active Partner">Active Partner</option>
            <option value="Inactive Partner">Inactive Partner</option>
          </select>
        </div>

        {/* Capability Chips */}
        <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100 flex-wrap text-xs">
          <span className="text-slate-500 font-semibold flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Capability Filters:</span>
          </span>

          <button
            onClick={() => setRequiresNgs(!requiresNgs)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
              requiresNgs ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            NGS Capability
          </button>

          <button
            onClick={() => setRequiresGenetic(!requiresGenetic)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
              requiresGenetic ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Genetic Testing
          </button>

          <button
            onClick={() => setRequiresOncology(!requiresOncology)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
              requiresOncology ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Oncology Testing
          </button>

          <button
            onClick={() => setRequiresInHouse(!requiresInHouse)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
              requiresInHouse ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            In-House Lab
          </button>

          {(selectedCountry || selectedType || selectedStatus || searchQuery || requiresNgs || requiresGenetic || requiresOncology || requiresInHouse) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCountry('');
                setSelectedType('');
                setSelectedStatus('');
                setRequiresNgs(false);
                setRequiresGenetic(false);
                setRequiresOncology(false);
                setRequiresInHouse(false);
              }}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 ml-auto hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Companies Table (Clean horizontal scroll, with guaranteed column spacing) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap">
                <th className="py-3.5 px-4 min-w-[220px]">Company ID & Name</th>
                <th className="py-3.5 px-4 min-w-[130px]">Location</th>
                <th className="py-3.5 px-4 min-w-[150px]">Type</th>
                <th className="py-3.5 px-4 min-w-[200px]">Capabilities</th>
                <th className="py-3.5 px-4 min-w-[140px]">Relationship</th>
                <th className="py-3.5 px-4 min-w-[180px]">Primary Contact</th>
                <th className="py-3.5 px-4 min-w-[150px]">Assigned / Last Contact</th>
                <th className="py-3.5 px-4 min-w-[100px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCompanies.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    <Building2 className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="text-sm font-semibold text-slate-700">No diagnostic companies match the criteria</p>
                    <p className="text-xs text-slate-400 mt-1">Try resetting filters or adding a new company</p>
                  </td>
                </tr>
              ) : (
                filteredCompanies.map((c) => (
                  <tr
                    key={c.id}
                    className="hover:bg-slate-50/80 transition cursor-pointer"
                    onClick={() => onSelectCompany(c)}
                  >
                    {/* ID & Name */}
                    <td className="py-4 px-4 min-w-[220px]">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                          {c.company_id}
                        </span>
                        {c.is_verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" title="Verified Diagnostic Laboratory" />
                        )}
                      </div>
                      <p className="font-bold text-slate-900 text-sm hover:text-blue-600 transition leading-snug">
                        {c.name}
                      </p>
                      {c.website && (
                        <a
                          href={c.website}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[11px] text-blue-600 hover:underline flex items-center gap-1 mt-1 font-medium"
                        >
                          <span className="truncate max-w-[180px]">{c.website.replace('https://', '')}</span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0" />
                        </a>
                      )}
                    </td>

                    {/* Location */}
                    <td className="py-4 px-4 min-w-[130px]">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span>{c.country}</span>
                      </div>
                      <p className="text-slate-500 text-[11px] pl-5 mt-0.5">{c.city}</p>
                    </td>

                    {/* Type */}
                    <td className="py-4 px-4 min-w-[150px]">
                      <span className="font-semibold text-slate-800 block">{c.company_type}</span>
                      {c.in_house_laboratory === 'Yes' ? (
                        <span className="inline-block text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 font-bold mt-1">
                          ✓ In-house Lab
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 block mt-1">
                          In-house: {c.in_house_laboratory}
                        </span>
                      )}
                    </td>

                    {/* Capabilities */}
                    <td className="py-4 px-4 min-w-[200px]">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {c.ngs_capability && (
                          <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-200">
                            NGS
                          </span>
                        )}
                        {c.genetic_testing_capability && (
                          <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200">
                            Genetics
                          </span>
                        )}
                        {c.oncology_testing_capability && (
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200">
                            Oncology
                          </span>
                        )}
                        {c.pathology_services && (
                          <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded border border-purple-200">
                            Pathology
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-500 font-medium">
                        {(c.accreditations_certifications || []).join(', ') || 'No Accreditations listed'}
                      </p>
                    </td>

                    {/* Relationship Status */}
                    <td className="py-4 px-4 min-w-[140px] whitespace-nowrap">
                      <StatusBadge status={c.relationship_status} />
                    </td>

                    {/* Primary Contact */}
                    <td className="py-4 px-4 min-w-[180px]">
                      <p className="font-bold text-slate-900">{c.contact_person || 'Not Assigned'}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{c.designation || '—'}</p>
                      {c.email && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                          <Mail className="w-3 h-3 text-slate-400 flex-shrink-0" />
                          <span className="truncate max-w-[150px]">{c.email}</span>
                        </div>
                      )}
                    </td>

                    {/* Assigned Employee & Last Contact */}
                    <td className="py-4 px-4 min-w-[150px]">
                      <p className="font-semibold text-slate-800">{c.assigned_employee || 'Unassigned'}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {c.last_contact_date ? `Last: ${c.last_contact_date}` : 'Never contacted'}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 min-w-[100px] text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onSelectCompany(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onOpenEdit(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                          title="Edit Company"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteCompany(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Delete Company"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
