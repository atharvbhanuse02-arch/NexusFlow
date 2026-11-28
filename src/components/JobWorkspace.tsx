import React, { useState, useEffect } from 'react';
import { Briefcase, Plus, CheckCircle, Clock, Trash2, Sparkles, Download, ArrowRight, ShieldCheck } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Todo' | 'In Progress' | 'Completed';
  dueDate: string;
}

export const JobWorkspace: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('nexusflow_job_tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return [
      { id: '1', title: 'Client Q1 Operations Review', category: 'Strategy', priority: 'High', status: 'In Progress', dueDate: '2026-12-01' },
      { id: '2', title: 'Automate API Webhook Pipeline', category: 'Engineering', priority: 'High', status: 'Completed', dueDate: '2026-11-28' },
      { id: '3', title: 'Prepare Team Productivity Audit', category: 'Management', priority: 'Medium', status: 'Todo', dueDate: '2026-12-05' }
    ];
  });

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Operations');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [aiGenerating, setAiGenerating] = useState(false);

  useEffect(() => {
    localStorage.setItem('nexusflow_job_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      category: newCategory,
      priority: newPriority,
      status: 'Todo',
      dueDate: new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0]
    };
    setTasks([task, ...tasks]);
    setNewTaskTitle('');
  };

  const toggleStatus = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Todo' ? 'In Progress' : t.status === 'In Progress' ? 'Completed' : 'Todo';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const exportCSV = () => {
    const headers = ['ID', 'Title', 'Category', 'Priority', 'Status', 'Due Date'];
    const rows = tasks.map(t => [t.id, `"${t.title}"`, t.category, t.priority, t.status, t.dueDate]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'nexusflow_job_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="job-workspace" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Real Job & Task Productivity Utility</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Live Job Workflow & Task Manager
            </h3>
            <p className="text-slate-400 text-sm sm:text-base">
              Use NexusFlow directly for your daily job operations. Manage tasks, track priorities, and export professional CSV reports managed by Atharv Nandkishor Bhanuse.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={exportCSV}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white font-semibold text-xs hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>Export Job CSV Report</span>
            </button>
          </div>
        </div>

        {/* Task Creator Form */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 mb-8 shadow-xl">
          <form onSubmit={addTask} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Enter new job task or project milestone..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Job Task</span>
            </button>
          </form>
        </div>

        {/* Task List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Todo', 'In Progress', 'Completed'].map((statusFilter) => {
            const filteredTasks = tasks.filter(t => t.status === statusFilter);
            return (
              <div key={statusFilter} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      statusFilter === 'Todo' ? 'bg-amber-400' : statusFilter === 'In Progress' ? 'bg-indigo-400' : 'bg-emerald-400'
                    }`} />
                    <span>{statusFilter}</span>
                  </h4>
                  <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {filteredTasks.length}
                  </span>
                </div>

                <div className="space-y-3 min-h-[200px]">
                  {filteredTasks.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-8">No tasks in this column</p>
                  ) : (
                    filteredTasks.map((task) => (
                      <div 
                        key={task.id}
                        className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 transition-all space-y-3 shadow-sm group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="text-sm font-semibold text-white leading-snug">{task.title}</h5>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-900">
                          <span className={`px-2 py-0.5 rounded font-medium ${
                            task.priority === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-slate-900 text-slate-300'
                          }`}>
                            {task.priority}
                          </span>
                          <button
                            onClick={() => toggleStatus(task.id)}
                            className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
                          >
                            <span>Move</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
