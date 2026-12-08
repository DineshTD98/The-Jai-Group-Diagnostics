import React, { useState } from 'react';
import {
  FileText,
  Upload,
  Search,
  Filter,
  Download,
  ExternalLink,
  Plus,
  Building2,
  FolderKanban,
  FileSpreadsheet,
  CheckCircle2,
  Edit,
  Trash2,
} from 'lucide-react';
import { Modal } from '../common/Modal';

export function DocumentsView({
  documents,
  companies,
  projects,
  onOpenAdd,
  onOpenEdit,
  onDeleteDocument,
  onAddDocument,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newDoc, setNewDoc] = useState({
    title: '',
    file_name: '',
    category: 'Technical',
    project_id: projects[0]?.id || '',
    company_id: '',
    uploaded_by: 'Carlos Mendoza',
  });

  const filteredDocuments = documents.filter(d => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        d.title.toLowerCase().includes(q) ||
        d.file_name.toLowerCase().includes(q) ||
        (d.company_name && d.company_name.toLowerCase().includes(q)) ||
        (d.project_name && d.project_name.toLowerCase().includes(q));
      if (!matches) return false;
    }
    if (categoryFilter && d.category !== categoryFilter) return false;
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newDoc.title.trim() || !newDoc.file_name.trim()) return;

    const prj = projects.find(p => p.id === newDoc.project_id);
    const comp = companies.find(c => c.id === newDoc.company_id);

    onAddDocument({
      ...newDoc,
      file_path: `/storage/${newDoc.file_name}`,
      file_size_bytes: 1450000,
      mime_type: 'application/pdf',
      project_name: prj ? prj.name : '',
      company_name: comp ? comp.name : '',
    });

    setIsModalOpen(false);
    setNewDoc({
      title: '',
      file_name: '',
      category: 'Technical',
      project_id: projects[0]?.id || '',
      company_id: '',
      uploaded_by: 'Carlos Mendoza',
    });
  };

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span>Documents & Technical Protocols Vault</span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-semibold border border-slate-200">
              {filteredDocuments.length} Documents
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Validation dossiers, clinical brochures, specimen shipping protocols, and signed master partner agreements
          </p>
        </div>

        <button
          onClick={() => (onOpenAdd ? onOpenAdd() : setIsModalOpen(true))}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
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
            placeholder="Search documents by title, file name, company..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition text-xs"
        >
          <option value="">All Categories</option>
          <option value="Technical">Technical</option>
          <option value="Protocol">Protocol</option>
          <option value="Agreement">Agreement</option>
          <option value="Contract">Contract</option>
          <option value="Proposal">Proposal</option>
          <option value="Brochure">Brochure</option>
        </select>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDocuments.length === 0 ? (
          <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400">
            <FileText className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-700">No documents found</p>
          </div>
        ) : (
          filteredDocuments.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition text-xs flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 flex-shrink-0 mt-0.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {doc.category}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm mt-1 truncate">
                    {doc.title}
                  </h4>
                  <p className="font-mono text-slate-400 text-[11px] truncate mt-0.5">
                    {doc.file_name}
                  </p>
                  <div className="flex items-center gap-2 text-slate-500 text-[11px] mt-2">
                    {doc.project_name && <span>{doc.project_name}</span>}
                    {doc.company_name && <span>• {doc.company_name}</span>}
                    <span>• Uploaded by {doc.uploaded_by}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => alert(`Simulating download for: ${doc.file_name}`)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition"
                  title="Download Document"
                >
                  <Download className="w-4 h-4" />
                </button>

                {onOpenEdit && (
                  <button
                    onClick={() => onOpenEdit(doc)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                    title="Edit Document"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                )}

                {onDeleteDocument && (
                  <button
                    onClick={() => onDeleteDocument(doc)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                    title="Delete Document"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Upload Document Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload Protocol or Agreement Document"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Document Title *</label>
            <input
              type="text"
              value={newDoc.title}
              onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
              placeholder="e.g. MedGenome Liquid Biopsy Specimen SOP"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">File Name *</label>
            <input
              type="text"
              value={newDoc.file_name}
              onChange={(e) => setNewDoc({ ...newDoc, file_name: e.target.value })}
              placeholder="MedGenome_cfDNA_Protocol_v2.pdf"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={newDoc.category}
                onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Technical">Technical</option>
                <option value="Protocol">Protocol</option>
                <option value="Agreement">Agreement</option>
                <option value="Contract">Contract</option>
                <option value="Proposal">Proposal</option>
                <option value="Brochure">Brochure</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Associated Project</label>
              <select
                value={newDoc.project_id}
                onChange={(e) => setNewDoc({ ...newDoc, project_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Associated Company (Optional)</label>
            <select
              value={newDoc.company_id}
              onChange={(e) => setNewDoc({ ...newDoc, company_id: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">None / General Project Document</option>
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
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
              Save Document Record
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
