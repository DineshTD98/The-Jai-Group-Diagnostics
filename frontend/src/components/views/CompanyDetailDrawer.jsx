import React, { useState } from 'react';
import {
  X,
  Building2,
  MapPin,
  Globe,
  Linkedin,
  Phone,
  Mail,
  Dna,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Calendar,
  FolderKanban,
  FileText,
  Plus,
  MessageSquare,
  Award,
  ExternalLink,
  Edit,
  Trash2,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';

export function CompanyDetailDrawer({
  company,
  onClose,
  onEdit,
  onDeleteCompany,
  activities = [],
  companyProjects = [],
  productInterests = [],
  products = [],
  onAddActivity,
  onEditActivity,
  onDeleteActivity,
}) {
  const [activeTab, setActiveTab] = useState('overview'); // overview, interactions, projects, products

  if (!company) return null;

  const relevantActivities = activities.filter(a => a.company_id === company.id);
  const relevantProjects = companyProjects.filter(cp => cp.company_id === company.id);
  const relevantInterests = productInterests.filter(pi => pi.company_id === company.id);
  const website = company.website?.trim();
  const websiteHref = website
    ? (/^https?:\/\//i.test(website) ? website : `https://${website}`)
    : null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-2xl bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3">
            <div className="min-w-0 pr-2 flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {company.company_id}
                </span>
                <StatusBadge status={company.relationship_status} />
                {company.is_verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900 truncate">
                {company.name}
              </h2>
              <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{company.city}, {company.country}</span>
                </span>
                <span>•</span>
                <span>{company.company_type}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => onEdit(company)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                Edit
              </button>
              {onDeleteCompany && (
                <button
                  onClick={() => onDeleteCompany(company)}
                  className="px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition"
                >
                  Delete
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 px-6 bg-white text-xs font-semibold text-slate-600 overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Overview & Capabilities
            </button>
            <button
              onClick={() => setActiveTab('interactions')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'interactions'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Interactions & Activities ({relevantActivities.length})
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'projects'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Projects ({relevantProjects.length})
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'products'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Product Interest ({relevantInterests.length})
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Company Profile */}
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                    Company Profile & Key Details
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-slate-500 block mb-1">Website:</span>
                      {websiteHref ? (
                        <a
                          href={websiteHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:underline break-all"
                        >
                          <Globe className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{website}</span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0" />
                        </a>
                      ) : (
                        <span className="text-slate-400 italic">No website added</span>
                      )}
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Services:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {(company.services || []).length > 0 ? (
                          company.services.map((service, idx) => (
                            <span
                              key={`${service}-${idx}`}
                              className="rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 border border-emerald-100"
                            >
                              {service}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 italic">No services recorded</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Diagnostic Specializations:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {(company.diagnostic_specializations || []).length > 0 ? (
                          company.diagnostic_specializations.map((specialization, idx) => (
                            <span
                              key={`${specialization}-${idx}`}
                              className="rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-700 border border-blue-100"
                            >
                              {specialization}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 italic">No specializations recorded</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Laboratory Capabilities Matrix */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-1.5">
                    <Dna className="w-4 h-4 text-blue-600" />
                    <span>Laboratory Capabilities & Infrastructure</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600">Next-Gen Sequencing (NGS):</span>
                      <span className={`font-semibold ${company.ngs_capability ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {company.ngs_capability ? '✓ Available' : '✗ None'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600">Genetic Testing:</span>
                      <span className={`font-semibold ${company.genetic_testing_capability ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {company.genetic_testing_capability ? '✓ Available' : '✗ None'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600">Molecular Diagnostics:</span>
                      <span className={`font-semibold ${company.molecular_diagnostics_capability ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {company.molecular_diagnostics_capability ? '✓ Available' : '✗ None'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600">Oncology Testing:</span>
                      <span className={`font-semibold ${company.oncology_testing_capability ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {company.oncology_testing_capability ? '✓ Available' : '✗ None'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600">Pathology Services:</span>
                      <span className={`font-semibold ${company.pathology_services ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {company.pathology_services ? '✓ Available' : '✗ None'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600">In-house Laboratory:</span>
                      <span className="font-semibold text-blue-700">
                        {company.in_house_laboratory}
                      </span>
                    </div>
                  </div>

                  {/* Accreditations */}
                  <div className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">Accreditations:</span>
                    <div className="flex flex-wrap gap-1">
                      {(company.accreditations_certifications || []).map((acc, idx) => (
                        <span key={idx} className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {acc}
                        </span>
                      ))}
                      {(company.accreditations_certifications || []).length === 0 && (
                        <span className="text-xs text-slate-400 italic">None logged</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Primary Contact Person */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                    Key Decision Maker & Contact
                  </h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Name:</span>
                      <span className="font-bold text-slate-900">{company.contact_person || 'Not assigned'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Designation:</span>
                      <span className="text-slate-700">{company.designation || '—'}</span>
                    </div>
                    {company.email && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 font-medium">Email:</span>
                        <a href={`mailto:${company.email}`} className="text-blue-600 hover:underline">
                          {company.email}
                        </a>
                      </div>
                    )}
                    {company.phone_whatsapp && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 font-medium">Phone / WhatsApp:</span>
                        <span className="font-mono text-slate-800">{company.phone_whatsapp}</span>
                      </div>
                    )}
                    {company.linkedin_profile && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 font-medium">LinkedIn:</span>
                        <a href={company.linkedin_profile} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                          <span>Profile URL</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Account Details & Remarks */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3 text-xs">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Account Notes & History
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-slate-500 block">Lead Source:</span>
                      <span className="font-medium text-slate-800">{company.lead_source || 'Direct Outreach'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Assigned Jai Group Employee:</span>
                      <span className="font-medium text-slate-800">{company.assigned_employee || 'Unassigned'}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-500 block mb-1">Internal Remarks:</span>
                    <p className="p-3 bg-white rounded-lg border border-slate-200 text-slate-700 italic">
                      "{company.remarks || 'No specific notes logged.'}"
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'interactions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Chronological Interaction History
                  </h3>
                  <button
                    onClick={() => onAddActivity(company.id)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Log Activity</span>
                  </button>
                </div>

                {relevantActivities.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center italic">
                    No interactions logged yet. Click 'Log Activity' to record a call, meeting, or message.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {relevantActivities.map(act => (
                      <div key={act.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-semibold">
                              {act.activity_type}
                            </span>
                            <span>{act.activity_date?.split('T')[0]}</span>
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-500 text-[11px]">By {act.responsible_employee}</span>
                            {(onEditActivity || onDeleteActivity) && (
                              <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                                {onEditActivity && (
                                  <button
                                    onClick={() => onEditActivity(act)}
                                    className="p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                                    title="Edit Activity"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                {onDeleteActivity && (
                                  <button
                                    onClick={() => onDeleteActivity(act)}
                                    className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                    title="Delete Activity"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-slate-800 font-medium">{act.description}</p>
                        {act.meeting_summary && (
                          <div className="mt-1 p-2 bg-white rounded border border-slate-200 text-slate-600">
                            <strong>Summary:</strong> {act.meeting_summary}
                          </div>
                        )}
                        {act.action_items && (
                          <p className="text-blue-700 font-medium">
                            <strong>Action Items:</strong> {act.action_items}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Associated Diagnostic Projects
                </h3>
                {relevantProjects.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center italic">
                    This company has not been associated with any projects yet. Go to Automated Mapping to recommend it.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {relevantProjects.map(cp => (
                      <div key={cp.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{cp.project_name}</span>
                          <span className="font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded text-[11px]">
                            Match Score: {cp.match_score}%
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={cp.is_approved ? 'success' : cp.is_rejected ? 'danger' : 'warning'}>
                            {cp.is_approved ? 'Approved for Outreach' : cp.is_rejected ? 'Rejected' : 'Pending Review'}
                          </Badge>
                          <span className="text-slate-500">•</span>
                          <span className="font-medium text-slate-700">Outreach: {cp.outreach_status}</span>
                        </div>
                        {cp.match_explanation?.recommendation_summary && (
                          <p className="text-slate-600 italic bg-white p-2 rounded border border-slate-200 text-[11px]">
                            {cp.match_explanation.recommendation_summary}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Product-Level Interest History
                </h3>
                {relevantInterests.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center italic">
                    No product interest recorded yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {relevantInterests.map(pi => {
                      const prod = products.find(p => p.id === pi.product_id);
                      return (
                        <div key={pi.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                          <div>
                            <p className="font-bold text-slate-900">{prod ? prod.name : 'Diagnostic Test'}</p>
                            <p className="text-slate-500 text-[11px]">{pi.notes || 'No specific notes'}</p>
                          </div>
                          <StatusBadge status={pi.interest_level} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
