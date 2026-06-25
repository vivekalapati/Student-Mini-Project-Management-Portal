import { ClipboardX, Plus } from 'lucide-react'

export default function EmptyState({ filtered, onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4">
        <ClipboardX className="w-8 h-8 text-indigo-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
        {filtered ? 'No matching tasks' : 'No tasks yet'}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
        {filtered
          ? "Try adjusting your search or filter to find what you're looking for."
          : 'Get started by creating your first task.'}
      </p>
      {!filtered && (
        <button onClick={onAdd} className="btn-primary mt-6 text-sm flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Create First Task
        </button>
      )}
    </div>
  )
}
