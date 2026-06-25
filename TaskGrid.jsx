import TaskCard from './TaskCard'
import LoadingGrid from './LoadingGrid'
import EmptyState from './EmptyState'

export default function TaskGrid({ tasks, loading, filters, onEdit, onDelete, onStatusChange, onAdd }) {
  if (loading) return <LoadingGrid />

  const isFiltered = !!(filters.search || filters.status !== 'all')

  if (!tasks.length) {
    return <EmptyState filtered={isFiltered} onAdd={onAdd} />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
