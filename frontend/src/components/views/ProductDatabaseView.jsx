import React, { useState } from 'react';
import {
  Dna,
  Plus,
  Search,
  Filter,
  DollarSign,
  Clock,
  MapPin,
  ExternalLink,
  Edit,
  Trash2,
  CheckCircle2,
  FolderKanban,
} from 'lucide-react';
import { Badge, StatusBadge } from '../common/Badge';

export function ProductDatabaseView({
  products,
  projects,
  onOpenAdd,
  onOpenEdit,
  onDeleteProduct,
  onSelectProduct,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const filteredProducts = products.filter(p => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        p.name.toLowerCase().includes(q) ||
        p.product_id.toLowerCase().includes(q) ||
        p.clinical_application.toLowerCase().includes(q) ||
        p.testing_methodology.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (selectedProject && p.project_id !== selectedProject) return false;
    if (selectedStatus && p.product_status !== selectedStatus) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Dna className="w-5 h-5 text-blue-600" />
            <span>Diagnostic Products & Test Database</span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-semibold border border-slate-200">
              {filteredProducts.length} Tests
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Clinical assay catalog: comprehensive oncology panels, exomes, liquid biopsies, and NIPT
          </p>
        </div>

        <button
          onClick={onOpenAdd}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Diagnostic Test</span>
        </button>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assays, gene panels, methodologies..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition text-xs"
          >
            <option value="">All Associated Projects</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.principal_company} - {p.name.substring(0, 30)}...</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition text-xs"
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Commercial Launch">Commercial Launch</option>
            <option value="Under Regulatory Review">Under Regulatory Review</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProducts.map((product) => {
          const associatedProject = projects.find(p => p.id === product.project_id);

          return (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {product.product_id}
                  </span>
                  <div className="flex items-center gap-1">
                    <StatusBadge status={product.product_status} />
                    <button
                      onClick={() => onOpenEdit(product)}
                      className="p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(product)}
                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="Delete Test"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-sm mt-1 mb-1">
                  {product.name}
                </h3>

                <p className="text-[11px] text-blue-600 font-semibold mb-2 flex items-center gap-1">
                  <FolderKanban className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">Project: {associatedProject ? associatedProject.name : product.project_name || 'Assigned Project'}</span>
                </p>

                <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                  {product.clinical_application}
                </p>

                {/* Technical specs */}
                <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200 mb-4">
                  <div>
                    <span className="text-slate-400 text-[10px] block font-semibold">Methodology:</span>
                    <span className="text-slate-800 font-medium text-[11px]">{product.testing_methodology}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200/70">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>Turnaround:</span>
                    </span>
                    <span className="font-semibold text-slate-800">{product.turnaround_time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Specimen Type:</span>
                    <span className="font-semibold text-slate-800 truncate max-w-[150px]">{product.sample_type}</span>
                  </div>
                </div>
              </div>

              {/* Pricing & Commercial Structure */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Partner Price:</span>
                  <span className="font-extrabold text-emerald-600 text-base">
                    ${Number(product.partner_pricing_usd).toLocaleString()} USD
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-semibold">List Price:</span>
                  <span className="font-semibold text-slate-500 text-xs line-through">
                    ${Number(product.pricing_usd).toLocaleString()} USD
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {filteredProducts.length === 1 && (
          <div
            onClick={onOpenAdd}
            className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-50/20 transition group min-h-[280px]"
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-100 group-hover:scale-105 transition">
              <Plus className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition">
              Add New Diagnostic Assay
            </h4>
            <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
              Register molecular panels, liquid biopsies, exomes, or NIPT tests with partner and list pricing structures.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
