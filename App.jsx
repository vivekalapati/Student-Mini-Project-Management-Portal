import { useState, useCallback } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { useTasks } from './hooks/useTasks'
import Navbar from './components/Navbar'
import StatsBar from './components/StatsBar'
import FilterBar from './components/FilterBar'
import TaskGrid from './components/TaskGrid'
import TaskModal from './components/TaskModal'
import ConfirmModal from './components/ConfirmModal'
import toast from 'react-hot-toast'

function Portal() {
  const {
    tasks, stats, loading, statsLoading, filters,
    updateFilters, createTask, updateTask, updateStatus, deleteTask,
  } = useTasks()

  // Modal state
  const [taskModal, setTaskModal] = useState(null)   // null | {} (new) | task (edit)
  const [confirmTask, setConfirmTask] = useState(null) // null | task

  const openNew = () => setTaskModal({})
  const openEdit = (task) => setTaskModal(task)
  const closeTaskModal = () => setTaskModal(null)
  const closeConfirm = () => setConfirmTask(null)

  const handleSave = useCallback(async (data) => {
    if (taskModal?.id) {
      await updateTask(taskModal.id, data)
    } else {
      await createTask(data)
    }
  }, [taskModal, createTask, updateTask])

  const handleDelete = useCallback(async () => {
    await deleteTask(confirmTask.id)
    setConfirmTask(null)
  }, [confirmTask, deleteTask])

  const handleStatusChange = useCallback(async (id, status) => {
    try {
      await updateStatus(id, status)
    } catch (err) {
      toast.error(err.message)
    }
  }, [updateStatus])

  const isFiltered = !!(filters.search || filters.status !== 'all')

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Page heading */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage and track all your mini project tasks
          </p>
        </div>

        {/* Statistics */}
        <StatsBar stats={stats} loading={statsLoading} />

        {/* Filter / search bar */}
        <FilterBar filters={filters} onUpdate={updateFilters} onAdd={openNew} />

        {/* Task count indicator */}
        {!loading && tasks.length > 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {isFiltered
              ? `${tasks.length} result${tasks.length !== 1 ? 's' : ''} found`
              : `${tasks.length} task${tasks.length !== 1 ? 's' : ''} total`}
          </p>
        )}

        {/* Task grid */}
        <TaskGrid
          tasks={tasks}
          loading={loading}
          filters={filters}
          onEdit={openEdit}
          onDelete={setConfirmTask}
          onStatusChange={handleStatusChange}
          onAdd={openNew}
        />
      </main>

      {/* Task create/edit modal */}
      {taskModal !== null && (
        <TaskModal
          task={taskModal?.id ? taskModal : null}
          onClose={closeTaskModal}
          onSave={handleSave}
        />
      )}

      {/* Delete confirmation modal */}
      {confirmTask && (
        <ConfirmModal
          title="Delete Task"
          message={`Are you sure you want to delete "${confirmTask.title}"? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={closeConfirm}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Portal />
    </ThemeProvider>
  )
}
