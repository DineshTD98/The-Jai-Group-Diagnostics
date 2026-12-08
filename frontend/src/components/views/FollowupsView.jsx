import React, { useState } from 'react';
import {
  ListTodo,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Calendar,
  User,
  Building2,
  FolderKanban,
  CheckSquare,
  Square,
  Search,
  Edit,
  Trash2,
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';

export function FollowupsView({
  followups,
  companies,
  projects,
  onToggleStatus,
  onOpenAdd,
  onOpenEdit,
  onDeleteFollowup,
  onAddFollowup,
  onSelectCompany,
}) {
  const [filterStatus, setFilterStatus] = useState('All'); // All, Pending, Completed, Overdue
  const [filterPriority, setFilterPriority] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    company_id: companies[0]?.id || '',
    project_id: projects[0]?.id || '',
    assigned_to: 'Carlos Mendoza',
    due_date: new Date().toISOString().split('T')[0],
    priority: 'High',
  });

  const today = new Date().toISOString().split('T')[0];

  const filteredFollowups = followups.filter(f => {
    const isOverdue = f.status !== 'Completed' && f.due_date < today;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches =
        f.title.toLowerCase().includes(q) ||
        (f.description && f.description.toLowerCase().includes(q)) ||
        (f.company_name && f.company_name.toLowerCase().includes(q)) ||
        f.assigned_to.toLowerCase().includes(q);
      if (!matches) return false;
    }

    if (filterStatus === 'Pending' && f.status !== 'Pending') return false;
    if (filterStatus === 'Completed' && f.status !== 'Completed') return false;
    if (filterStatus === 'Overdue' && !isOverdue) return false;
    if (filterPriority && f.priority !== filterPriority) return false;

    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    const comp = companies.find(c => c.id === newTask.company_id);
    const prj = projects.find(p => p.id === newTask.project_id);

    onAddFollowup({
      ...newTask,
      company_name: comp ? comp.name : '',
      project_name: prj ? prj.name : '',
    });

    setIsModalOpen(false);
    setNewTask({
      title: '',
      description: '',
      company_id: companies[0]?.id || '',
      project_id: projects[0]?.id || '',
      assigned_to: 'Carlos Mendoza',
      due_date: new Date().toISOString().split('T')[0],
      priority: 'High',
    });
  };

  const overdueCount = followups.filter(f => f.status !== 'Completed' && f.due_date < today).length;
  const pendingCount = followups.filter(f => f.status === 'Pending').length;

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ListTodo className="w-5 h-5 text-blue-600" />
            <span>Follow-ups & Action Items</span>
            {overdueCount > 0 && (
              <span className="text-xs bg-rose-100 text-rose-700 px-2.5 py-0.5 rounded-full font-bold border border-rose-300 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-rose-600" />
                <span>{overdueCount} Overdue</span>
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500">
            Assigned tasks, specimen export permits, custom proposals, and agreement follow-ups
          </p>
        </div>

        <button
          onClick={() => (onOpenAdd ? onOpenAdd() : setIsModalOpen(true))}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Follow-up Task</span>
        </button>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-1 sm:space-x-2">
          {['All', 'Pending', 'Overdue', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterStatus(tab)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                filterStatus === tab
                  ? tab === 'Overdue'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab} {tab === 'Overdue' ? `(${overdueCount})` : tab === 'Pending' ? `(${pendingCount})` : ''}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-8 pr-2 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-none focus:border-blue-500 transition text-xs"
          >
            <option value="">All Priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredFollowups.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400 mb-2" />
            <p className="text-sm font-medium text-slate-700">No action items in this view</p>
            <p className="text-xs text-slate-400 mt-1">All scheduled follow-ups are up to date</p>
          </div>
        ) : (
          filteredFollowups.map((task) => {
            const isCompleted = task.status === 'Completed';
            const isOverdue = !isCompleted && task.due_date < today;

            return (
              <div
                key={task.id}
                className={`p-4 rounded-xl border transition-all duration-150 flex items-start justify-between gap-4 text-xs ${
                  isCompleted
                    ? 'bg-slate-50/60 border-slate-200 opacity-60'
                    : isOverdue
                    ? 'bg-rose-50/40 border-rose-300'
                    : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'
                }`}
              >
                {/* Left check and info */}
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => onToggleStatus(task.id)}
                    className="mt-0.5 text-slate-400 hover:text-blue-600 transition flex-shrink-0"
                  >
                    {isCompleted ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-300 hover:text-slate-500" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`text-sm font-bold text-slate-900 ${isCompleted ? 'line-through text-slate-400' : ''}`}>
                        {task.title}
                      </h4>
                      <Badge variant={task.priority === 'Urgent' ? 'danger' : task.priority === 'High' ? 'warning' : 'default'} size="xs">
                        {task.priority} Priority
                      </Badge>
                      {isOverdue && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-600 text-white animate-pulse">
                          OVERDUE
                        </span>
                      )}
                    </div>

                    {task.description && (
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        {task.description}
                      </p>
                    )}

                    <div className="flex items-center gap-3 text-slate-400 text-[11px] mt-2 flex-wrap">
                      {task.company_name && (
                        <span
                          className="font-semibold text-blue-700 hover:underline cursor-pointer flex items-center gap-1"
                          onClick={() => {
                            const comp = companies.find(c => c.id === task.company_id);
                            if (comp) onSelectCompany(comp);
                          }}
                        >
                          <Building2 className="w-3 h-3 text-blue-500" />
                          <span>{task.company_name}</span>
                        </span>
                      )}
                      {task.project_name && (
                        <span>• Project: <strong>{task.project_name}</strong></span>
                      )}
                      <span>• Assigned: <strong>{task.assigned_to}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Right due date & actions */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <Calendar className={`w-3.5 h-3.5 ${isOverdue ? 'text-rose-600' : 'text-slate-400'}`} />
                      <span className={isOverdue ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                        {task.due_date}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {isCompleted ? 'Completed' : isOverdue ? 'Past Due' : 'Scheduled'}
                    </span>
                  </div>

                  {(onOpenEdit || onDeleteFollowup) && (
                    <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                      {onOpenEdit && (
                        <button
                          onClick={() => onOpenEdit(task)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                          title="Edit Task"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {onDeleteFollowup && (
                        <button
                          onClick={() => onDeleteFollowup(task)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Delete Task"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Task Creation Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule Action Item / Follow-up"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Task Title *</label>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="e.g. Deliver COFEPRIS sample export clearance protocol to Chopo"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Description & Deliverables</label>
            <textarea
              rows={2}
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              placeholder="Actionable steps, file links or questions to ask..."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company</label>
              <select
                value={newTask.company_id}
                onChange={(e) => setNewTask({ ...newTask, company_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">None / Internal Task</option>
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Project</label>
              <select
                value={newTask.project_id}
                onChange={(e) => setNewTask({ ...newTask, project_id: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">None / General</option>
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Assigned Employee</label>
              <input
                type="text"
                value={newTask.assigned_to}
                onChange={(e) => setNewTask({ ...newTask, assigned_to: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Due Date</label>
              <input
                type="date"
                value={newTask.due_date}
                onChange={(e) => setNewTask({ ...newTask, due_date: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Priority</label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Urgent">Urgent</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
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
              Create Action Item
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
