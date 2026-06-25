import { useEffect, useRef, useState } from 'react'
import { X, Loader2 } from 'lucide-react'

const EMPTY = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: '',
  assignedTo: '',
}

function validate(data) {
  const errors = {}
  if (!data.title.trim()) errors.title = 'Title is required'
  else if (data.title.trim().length > 150) errors.title = 'Title must be ≤ 150 characters'
  if (data.description.length > 1000) errors.description = 'Description must be ≤ 1000 characters'
  if (data.assignedTo.length > 100) errors.assignedTo = 'Name must be ≤ 100 characters'
  return errors
}

function toInputDate(iso) {
  if (!iso) return ''
  return iso.split('T')[0]
}

export default function TaskModal({ task, onClose, onSave }) {
  const isEdit = !!task?.id
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const firstRef = useRef(null)

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'pending',
        priority: task.priority || 'medium',
        dueDate: toInputDate(task.dueDate),
        assignedTo: task.assignedTo || '',
      })
    } else {
      setForm(EMPTY)
    }
    setErrors({})
    setTimeout(() => firstRef.current?.focus(), 50)
  }, [task])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    try {
      const payload = { ...form, dueDate: form.dueDate || null }
      await onSave(payload)
      onClose()
    } catch (err) {
      setErrors({ _server: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? 'Edit Task' : 'Create Task'}
    >
      <div className="card w-full max-w-lg animate-slide-up shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {isEdit ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-4 space-y-4">
            {/* Server error */}
            {errors._server && (
              <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
                {errors._server}
              </div>
            )}

            {/* Title */}
            <div>
              <label className="label" htmlFor="task-title">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                id="task-title"
                ref={firstRef}
                type="text"
                value={form.title}
                onChange={set('title')}
                placeholder="e.g. Implement login page"
                className={`input ${errors.title ? 'border-red-400 focus:ring-red-400' : ''}`}
              />
              {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="label" htmlFor="task-desc">Description</label>
              <textarea
                id="task-desc"
                value={form.description}
                onChange={set('description')}
                placeholder="Add task details…"
                rows={3}
                className={`input resize-none ${errors.description ? 'border-red-400 focus:ring-red-400' : ''}`}
              />
              <div className="flex justify-between mt-1">
                {errors.description
                  ? <p className="text-xs text-red-500">{errors.description}</p>
                  : <span />}
                <span className="text-xs text-gray-400">{form.description.length}/1000</span>
              </div>
            </div>

            {/* Status + Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label" htmlFor="task-status">Status</label>
                <select id="task-status" value={form.status} onChange={set('status')} className="input text-sm">
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="task-priority">Priority</label>
                <select id="task-priority" value={form.priority} onChange={set('priority')} className="input text-sm">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {/* Due date + Assigned to */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label" htmlFor="task-due">Due Date</label>
                <input id="task-due" type="date" value={form.dueDate} onChange={set('dueDate')} className="input text-sm" />
              </div>
              <div>
                <label className="label" htmlFor="task-assigned">Assigned To</label>
                <input
                  id="task-assigned"
                  type="text"
                  value={form.assignedTo}
                  onChange={set('assignedTo')}
                  placeholder="Student name"
                  className={`input text-sm ${errors.assignedTo ? 'border-red-400' : ''}`}
                />
                {errors.assignedTo && <p className="text-xs text-red-500 mt-1">{errors.assignedTo}</p>}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="btn-secondary text-sm">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary text-sm flex items-center gap-2 min-w-[100px] justify-center">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {saving ? 'Saving…' : (isEdit ? 'Save Changes' : 'Create Task')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
