import { Pencil, Trash2, Calendar, User, Flag } from 'lucide-react'

const STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'in-progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
}

const PRIORITY_STYLES = {
  low: 'text-gray-400',
  medium: 'text-amber-500',
  high: 'text-red-500',
}

const STATUS_OPTIONS = ['pending', 'in-progress', 'completed']

function formatDate(d) {
  if (!d) return null
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function isOverdue(dueDate, status) {
  if (!dueDate || status === 'completed') return false
  return new Date(dueDate) < new Date()
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const overdue = isOverdue(task.dueDate, task.status)

  return (
    <div className="card p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200 animate-slide-up">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug line-clamp-2 flex-1">
          {task.title}
        </h3>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {/* Status badge + quick-change */}
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className={`px-2 py-0.5 rounded-full font-medium border-0 cursor-pointer focus:ring-2 focus:ring-indigo-400 focus:outline-none text-xs ${STATUS_STYLES[task.status]}`}
          aria-label="Change task status"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>
          ))}
        </select>

        {/* Priority */}
        <span className={`flex items-center gap-0.5 font-medium ${PRIORITY_STYLES[task.priority]}`}>
          <Flag className="w-3 h-3" />
          {task.priority}
        </span>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 dark:text-gray-500 pt-1 border-t border-gray-100 dark:border-gray-700">
        {task.assignedTo && (
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {task.assignedTo}
          </span>
        )}
        {task.dueDate && (
          <span className={`flex items-center gap-1 ${overdue ? 'text-red-500 dark:text-red-400 font-medium' : ''}`}>
            <Calendar className="w-3 h-3" />
            {overdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
          </span>
        )}
        <span className="ml-auto">
          {formatDate(task.createdAt)}
        </span>
      </div>
    </div>
  )
}
