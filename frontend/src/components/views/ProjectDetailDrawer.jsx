import React, { useState } from 'react';
import {
  X,
  FolderKanban,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Clock,
  Dna,
  Cpu,
  TrendingUp,
  DollarSign,
  FileText,
  User,
  ArrowRight,
  Edit,
  Trash2,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';

export function ProjectDetailDrawer({
  project,
  onClose,
  onEdit,
  onDeleteProject,
  onLaunchMapping,
  companyProjects = [],
  products = [],
  activities = [],
  opportunities = [],
  onNavigate,
  onEditProduct,
  onDeleteProduct,
  onEditOpportunity,
  onDeleteOpportunity,
  onDeleteMapping,
}) {
  const [activeTab, setActiveTab] = useState('mapped'); // mapped, products, opportunities, requirements

  if (!project) return null;

  const projectMappings = companyProjects.filter(cp => cp.project_id === project.id);
  const projectProducts = products.filter(p => p.project_id === project.id);
  const projectActivities = activities.filter(a => a.project_id === project.id);
  const projectOpportunities = opportunities.filter(o => o.project_id === project.id);

  const approvedCount = projectMappings.filter(m => m.is_approved).length;
  const discussionsCount = projectMappings.filter(m => m.outreach_status.includes('Discussion') || m.outreach_status.includes('Meeting')).length;
  const activePartnersCount = projectMappings.filter(m => m.commercial_status === 'Active Commercial Partner').length;
  const totalRevenuePotential = projectOpportunities.reduce((sum, o) => sum + (Number(o.expected_annual_revenue) || 0), 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-3xl bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3">
            <div className="min-w-0 pr-2 flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {project.project_id}
                </span>
                <StatusBadge status={project.project_status} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 truncate">
                {project.name}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Principal: <strong className="text-slate-800">{project.principal_company}</strong> • Project Manager: {project.project_manager || 'Carlos Mendoza'}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => onLaunchMapping(project.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition shadow-sm"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Run Engine</span>
              </button>
              <button
                onClick={() => onEdit(project)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                Edit
              </button>
              {onDeleteProject && (
                <button
                  onClick={() => onDeleteProject(project)}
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

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-6 py-3 bg-slate-100/60 border-b border-slate-200 text-center text-xs">
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">Mapped Labs</span>
              <span className="text-base font-extrabold text-slate-900">{projectMappings.length}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">Approved</span>
              <span className="text-base font-extrabold text-blue-600">{approvedCount}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">In Discussions</span>
              <span className="text-base font-extrabold text-amber-600">{discussionsCount}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">Active Partners</span>
              <span className="text-base font-extrabold text-emerald-600">{activePartnersCount}</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 px-6 bg-white text-xs font-semibold text-slate-600 overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => setActiveTab('mapped')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'mapped' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Mapped Laboratories ({projectMappings.length})
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'products' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Diagnostic Products ({projectProducts.length})
            </button>
            <button
              onClick={() => setActiveTab('opportunities')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'opportunities' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Commercial Pipeline ({projectOpportunities.length})
            </button>
            <button
              onClick={() => setActiveTab('requirements')}
              className={`py-3 px-3 border-b-2 font-medium transition ${
                activeTab === 'requirements' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Requirements & Scoring Weights
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {activeTab === 'mapped' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Laboratories evaluated by the Automated Mapping Engine</span>
                  <button
                    onClick={() => onLaunchMapping(project.id)}
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Open Full Mapping Engine
                  </button>
                </div>

                {projectMappings.length === 0 ? (
                  <p className="text-center py-8 text-xs text-slate-400 italic">
                    No mappings generated yet. Click 'Run Engine' to match candidate laboratories!
                  </p>
                ) : (
                  projectMappings.slice(0, 10).map((m) => (
                    <div
                      key={m.id}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{m.company_name}</span>
                          <span className="text-slate-400">•</span>
                          <span className="text-slate-600 font-medium">{m.company_country}</span>
                        </div>
                        <p className="text-slate-500 text-[11px] mt-0.5">
                          Outreach: <strong>{m.outreach_status}</strong> • Commercial: <strong>{m.commercial_status}</strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`px-2 py-0.5 rounded text-xs font-extrabold ${
                          m.match_score >= 75 ? 'bg-emerald-100 text-emerald-800' : m.match_score >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {m.match_score}% Match
                        </span>
                        <Badge variant={m.is_approved ? 'success' : m.is_rejected ? 'danger' : 'warning'}>
                          {m.is_approved ? 'Approved' : m.is_rejected ? 'Rejected' : 'Review'}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-3">
                {projectProducts.length === 0 ? (
                  <p className="text-center py-8 text-xs text-slate-400 italic">
                    No products added for this project yet.
                  </p>
                ) : (
                  projectProducts.map(p => (
                    <div key={p.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{p.name}</span>
                          <span className="font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded text-[11px] font-bold border border-blue-200">
                            {p.product_id}
                          </span>
                        </div>
                        {(onEditProduct || onDeleteProduct) && (
                          <div className="flex items-center gap-1">
                            {onEditProduct && (
                              <button
                                onClick={() => onEditProduct(p)}
                                className="p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-slate-200 transition"
                                title="Edit Test"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {onDeleteProduct && (
                              <button
                                onClick={() => onDeleteProduct(p)}
                                className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                title="Delete Test"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                      <p className="text-slate-600">{p.clinical_application}</p>
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-slate-700">
                        <div>
                          <span className="text-slate-400 block text-[10px]">Methodology:</span>
                          <span className="font-semibold text-[11px]">{p.testing_methodology}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">TAT:</span>
                          <span className="font-semibold text-[11px]">{p.turnaround_time}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Partner Price:</span>
                          <span className="font-bold text-emerald-600 text-xs">${p.partner_pricing_usd} USD</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'opportunities' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Active deals and test volume agreements for this project</span>
                  <span className="font-bold text-slate-800">
                    Total Pipeline: ${totalRevenuePotential.toLocaleString()} USD
                  </span>
                </div>
                {projectOpportunities.length === 0 ? (
                  <p className="text-center py-8 text-xs text-slate-400 italic">
                    No commercial opportunities logged for this project yet.
                  </p>
                ) : (
                  projectOpportunities.map(opp => (
                    <div key={opp.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-900">{opp.deal_title}</p>
                        <p className="text-slate-500 text-[11px]">{opp.company_name} • {opp.estimated_monthly_volume} tests/mo</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="font-bold text-slate-900 text-sm">
                            ${Number(opp.expected_annual_revenue).toLocaleString()} USD
                          </span>
                          <StatusBadge status={opp.deal_status} />
                        </div>
                        {(onEditOpportunity || onDeleteOpportunity) && (
                          <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                            {onEditOpportunity && (
                              <button
                                onClick={() => onEditOpportunity(opp)}
                                className="p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-slate-200 transition"
                                title="Edit Deal"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {onDeleteOpportunity && (
                              <button
                                onClick={() => onDeleteOpportunity(opp)}
                                className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                title="Delete Deal"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'requirements' && (
              <div className="space-y-4 text-xs">
                {/* Weights breakdown */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="font-bold uppercase tracking-wider text-slate-600 text-[11px]">
                    Matching Engine Weights Configuration (Total: 100%)
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Specialization:</span>
                      <span className="font-bold text-blue-700">{project.weights?.weight_specialization || 25}%</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Capabilities:</span>
                      <span className="font-bold text-blue-700">{project.weights?.weight_capabilities || 25}%</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Product Relevance:</span>
                      <span className="font-bold text-blue-700">{project.weights?.weight_products || 20}%</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Country Suitability:</span>
                      <span className="font-bold text-blue-700">{project.weights?.weight_country || 10}%</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Previous Interest:</span>
                      <span className="font-bold text-blue-700">{project.weights?.weight_previous_interest || 10}%</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-500 block text-[10px]">Existing Relationship:</span>
                      <span className="font-bold text-blue-700">{project.weights?.weight_relationship || 10}%</span>
                    </div>
                  </div>
                </div>

                {/* Requirements detail */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <h4 className="font-bold uppercase tracking-wider text-slate-600 text-[11px]">
                    Technical & Commercial Protocols
                  </h4>
                  <div>
                    <span className="text-slate-500 font-semibold block">Sample Requirements:</span>
                    <p className="text-slate-800 mt-0.5">{project.sample_requirements || 'Standard clinical specimens.'}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold block">Technical Requirements:</span>
                    <p className="text-slate-800 mt-0.5">{project.technical_requirements || 'Valid extraction protocols.'}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold block">Regulatory Requirements:</span>
                    <p className="text-slate-800 mt-0.5">{project.regulatory_requirements || 'Standard local health ministry clearance.'}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold block">Commercial Structure:</span>
                    <p className="text-slate-800 mt-0.5">{project.commercial_requirements || '15% Jai Group commission on gross test sales.'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
