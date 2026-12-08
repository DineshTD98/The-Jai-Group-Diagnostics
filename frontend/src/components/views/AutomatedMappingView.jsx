import React, { useState, useMemo } from 'react';
import {
  Cpu,
  FolderKanban,
  Building2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sliders,
  RefreshCw,
  Search,
  Filter,
  ArrowRight,
  Sparkles,
  Info,
  ChevronDown,
  ChevronUp,
  MapPin,
  Dna,
  Clock,
  PhoneCall,
  Calendar,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';

export function AutomatedMappingView({
  projects,
  selectedProjectId,
  onSelectProject,
  mappings,
  onRecalculate,
  onApprove,
  onReject,
  onUpdateStatus,
  onSelectCompany,
  companies,
}) {
  const [activeTab, setActiveTab] = useState('all'); // all, high, potential, low, approved
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedMappingId, setExpandedMappingId] = useState(null);
  const [showWeightConfig, setShowWeightConfig] = useState(false);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  // Configurable weights state
  const [weights, setWeights] = useState({
    weight_specialization: currentProject?.weights?.weight_specialization ?? 25,
    weight_capabilities: currentProject?.weights?.weight_capabilities ?? 25,
    weight_products: currentProject?.weights?.weight_products ?? 20,
    weight_country: currentProject?.weights?.weight_country ?? 10,
    weight_previous_interest: currentProject?.weights?.weight_previous_interest ?? 10,
    weight_relationship: currentProject?.weights?.weight_relationship ?? 10,
  });

  // Keep weights in sync when project changes
  React.useEffect(() => {
    if (currentProject) {
      setWeights({
        weight_specialization: currentProject.weights?.weight_specialization ?? 25,
        weight_capabilities: currentProject.weights?.weight_capabilities ?? 25,
        weight_products: currentProject.weights?.weight_products ?? 20,
        weight_country: currentProject.weights?.weight_country ?? 10,
        weight_previous_interest: currentProject.weights?.weight_previous_interest ?? 10,
        weight_relationship: currentProject.weights?.weight_relationship ?? 10,
      });
    }
  }, [currentProject?.id]);

  // Filtered mappings
  const filteredMappings = useMemo(() => {
    return mappings.filter(m => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matches =
          m.company_name?.toLowerCase().includes(q) ||
          m.company_country?.toLowerCase().includes(q) ||
          m.company_city?.toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (activeTab === 'high') return m.match_priority === 'High-Priority';
      if (activeTab === 'potential') return m.match_priority === 'Potential';
      if (activeTab === 'low') return m.match_priority === 'Low-Priority';
      if (activeTab === 'approved') return m.is_approved;
      return true;
    });
  }, [mappings, activeTab, searchQuery]);

  // Counts
  const highCount = mappings.filter(m => m.match_priority === 'High-Priority').length;
  const potentialCount = mappings.filter(m => m.match_priority === 'Potential').length;
  const lowCount = mappings.filter(m => m.match_priority === 'Low-Priority').length;
  const approvedCount = mappings.filter(m => m.is_approved).length;

  const handleApplyWeights = () => {
    onRecalculate(currentProject.id, weights);
    setShowWeightConfig(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Engine Status */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <span>Automated Company-Project Mapping Engine</span>
            <span className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-bold border border-blue-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-blue-600" />
              <span>Algorithmic Scoring</span>
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated recommendations comparing laboratory capabilities against project requirements
          </p>
        </div>

        {/* Project Selector & Actions */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 py-1.5 shadow-xs text-xs">
            <FolderKanban className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
            <span className="text-slate-500 font-semibold">Project:</span>
            <select
              value={currentProject?.id}
              onChange={(e) => onSelectProject(e.target.value)}
              className="font-bold text-slate-800 bg-transparent border-0 focus:ring-0 p-0 cursor-pointer outline-none"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>
                  {p.principal_company}: {p.name.substring(0, 30)}...
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowWeightConfig(!showWeightConfig)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold shadow-xs transition ${
              showWeightConfig ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Tune Weights</span>
          </button>

          <button
            onClick={() => onRecalculate(currentProject?.id, weights)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-Run Engine</span>
          </button>
        </div>
      </div>

      {/* Weights Tuning Drawer / Box */}
      {showWeightConfig && (
        <div className="p-5 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-xl border border-blue-200 text-xs space-y-4 shadow-sm animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-blue-200/60">
            <h4 className="font-bold text-blue-950 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Multi-Variable Weight Configuration for {currentProject?.name}</span>
            </h4>
            <span className="text-slate-600 font-semibold text-xs">
              Total Weight: <strong className="text-blue-900">{Object.values(weights).reduce((a, b) => Number(a) + Number(b), 0)}%</strong>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Specialization %</label>
              <input
                type="number"
                value={weights.weight_specialization}
                onChange={(e) => setWeights({ ...weights, weight_specialization: Number(e.target.value) })}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-bold text-blue-700 text-center"
              />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Capabilities %</label>
              <input
                type="number"
                value={weights.weight_capabilities}
                onChange={(e) => setWeights({ ...weights, weight_capabilities: Number(e.target.value) })}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-bold text-blue-700 text-center"
              />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Products %</label>
              <input
                type="number"
                value={weights.weight_products}
                onChange={(e) => setWeights({ ...weights, weight_products: Number(e.target.value) })}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-bold text-blue-700 text-center"
              />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Country %</label>
              <input
                type="number"
                value={weights.weight_country}
                onChange={(e) => setWeights({ ...weights, weight_country: Number(e.target.value) })}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-bold text-blue-700 text-center"
              />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Prev Interest %</label>
              <input
                type="number"
                value={weights.weight_previous_interest}
                onChange={(e) => setWeights({ ...weights, weight_previous_interest: Number(e.target.value) })}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-bold text-blue-700 text-center"
              />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Relationship %</label>
              <input
                type="number"
                value={weights.weight_relationship}
                onChange={(e) => setWeights({ ...weights, weight_relationship: Number(e.target.value) })}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-bold text-blue-700 text-center"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              onClick={() => {
                setWeights({
                  weight_specialization: 25,
                  weight_capabilities: 25,
                  weight_products: 20,
                  weight_country: 10,
                  weight_previous_interest: 10,
                  weight_relationship: 10,
                });
              }}
              className="text-slate-600 hover:text-slate-900 font-semibold px-3 py-1.5"
            >
              Reset to 25/25/20/10/10/10
            </button>
            <button
              onClick={handleApplyWeights}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm transition"
            >
              Apply & Re-Calculate
            </button>
          </div>
        </div>
      )}

      {/* Priority Category Tabs & Search Bar (Separated so they never overlay) */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Scrollable Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              All Candidates ({mappings.length})
            </button>

            <button
              onClick={() => setActiveTab('high')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'high'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
              }`}
            >
              <span>Category A: High-Priority</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/30 font-extrabold">
                {highCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('potential')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'potential'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-amber-700 bg-amber-50 hover:bg-amber-100'
              }`}
            >
              <span>Category B: Potential</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/30 font-extrabold">
                {potentialCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('low')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'low'
                  ? 'bg-slate-700 text-white shadow-xs'
                  : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
              }`}
            >
              <span>Category C: Low-Priority</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/30 font-extrabold">
                {lowCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('approved')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'approved'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-blue-700 bg-blue-50 hover:bg-blue-100'
              }`}
            >
              <span>Approved for Outreach</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/30 font-extrabold">
                {approvedCount}
              </span>
            </button>
          </div>

          {/* Search within candidates */}
          <div className="relative w-full md:w-56 flex-shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search candidate labs..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>
      </div>

      {/* Mappings Cards List */}
      <div className="space-y-4">
        {filteredMappings.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400">
            <Cpu className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-semibold text-slate-700">No matching laboratories in this category</p>
            <p className="text-xs text-slate-400 mt-1">Try selecting another tab or adjusting project scoring weights</p>
          </div>
        ) : (
          filteredMappings.map((m) => {
            const isExpanded = expandedMappingId === m.id;
            const explanation = m.match_explanation || {};
            const breakdown = explanation.score_breakdown || {};

            return (
              <div
                key={m.id}
                className={`bg-white rounded-xl border transition-all duration-200 ${
                  m.is_approved
                    ? 'border-emerald-300 shadow-sm'
                    : m.is_rejected
                    ? 'border-slate-200 opacity-60'
                    : 'border-slate-200 hover:border-blue-300 shadow-sm'
                }`}
              >
                {/* Main Card Header Bar */}
                <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Company Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <h3 
                        className="font-extrabold text-slate-900 text-base hover:text-blue-600 cursor-pointer transition"
                        onClick={() => {
                          const comp = companies.find(c => c.id === m.company_id);
                          if (comp) onSelectCompany(comp);
                        }}
                      >
                        {m.company_name}
                      </h3>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{m.company_country} ({m.company_city})</span>
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500 font-medium">{m.company_type}</span>
                    </div>

                    {/* Matched tags */}
                    <div className="flex items-center gap-1.5 flex-wrap text-xs mt-2">
                      <span className="text-[11px] text-slate-400 font-semibold mr-1">Matched Capabilities:</span>
                      {(explanation.matched_capabilities || []).map((cap, i) => (
                        <span key={i} className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Match Score Display & Approval Actions */}
                  <div className="flex items-center justify-between lg:justify-end gap-5 flex-shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    {/* Score Gauge */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-2xl font-black text-slate-900 leading-none">
                          {m.match_score}%
                        </span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider block mt-1 ${
                          m.match_score >= 75 ? 'text-emerald-700' : m.match_score >= 50 ? 'text-amber-700' : 'text-slate-500'
                        }`}>
                          {m.match_priority}
                        </span>
                      </div>

                      <div className="w-20 bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                        <div
                          className={`h-full rounded-full ${
                            m.match_score >= 75
                              ? 'bg-emerald-500'
                              : m.match_score >= 50
                              ? 'bg-amber-500'
                              : 'bg-slate-400'
                          }`}
                          style={{ width: `${m.match_score}%` }}
                        />
                      </div>
                    </div>

                    {/* Approval Status & Actions */}
                    <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                      {m.is_approved ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Approved</span>
                        </span>
                      ) : m.is_rejected ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">
                          <XCircle className="w-4 h-4 text-rose-600" />
                          <span>Rejected</span>
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => onApprove(m.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition"
                            title="Approve laboratory for project outreach"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => onReject(m.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Dismiss candidate"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      <button
                        onClick={() => setExpandedMappingId(isExpanded ? null : m.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                        title="View match explanation breakdown"
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-600" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Match Explanation & Score Breakdown */}
                {isExpanded && (
                  <div className="p-5 bg-slate-50/90 border-t border-slate-200 text-xs space-y-4 animate-in fade-in duration-150">
                    {/* Recommendation summary */}
                    <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 shadow-xs">
                      <div className="flex items-center gap-2 font-bold text-slate-800 text-xs">
                        <Info className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>Recommendation Rationale:</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed text-xs">
                        {explanation.recommendation_summary}
                      </p>
                      {explanation.recommended_next_action && (
                        <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-start gap-2 text-blue-900 font-semibold">
                          <span className="text-blue-600 font-bold flex-shrink-0">Recommended Action:</span>
                          <span>{explanation.recommended_next_action}</span>
                        </div>
                      )}
                    </div>

                    {/* Breakdown Matrix */}
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                        Weighted Score Breakdown:
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-center">
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                          <span className="text-slate-400 text-[10px] block font-semibold">Specialization:</span>
                          <span className="font-extrabold text-slate-900 text-xs">{breakdown.specialization || 0} pts</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                          <span className="text-slate-400 text-[10px] block font-semibold">Capabilities:</span>
                          <span className="font-extrabold text-slate-900 text-xs">{breakdown.capabilities || 0} pts</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                          <span className="text-slate-400 text-[10px] block font-semibold">Products:</span>
                          <span className="font-extrabold text-slate-900 text-xs">{breakdown.products || 0} pts</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                          <span className="text-slate-400 text-[10px] block font-semibold">Country:</span>
                          <span className="font-extrabold text-slate-900 text-xs">{breakdown.country || 0} pts</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                          <span className="text-slate-400 text-[10px] block font-semibold">Prev Interest:</span>
                          <span className="font-extrabold text-slate-900 text-xs">{breakdown.previous_interest || 0} pts</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                          <span className="text-slate-400 text-[10px] block font-semibold">Relationship:</span>
                          <span className="font-extrabold text-slate-900 text-xs">{breakdown.relationship || 0} pts</span>
                        </div>
                      </div>
                    </div>

                    {/* Missing capabilities / Caveats */}
                    {explanation.missing_capabilities && explanation.missing_capabilities.length > 0 && (
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-[11px] font-bold">Verification Notices & Caveats:</strong>
                          <ul className="list-disc pl-4 space-y-0.5 mt-1 text-[11px] text-amber-800">
                            {explanation.missing_capabilities.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
