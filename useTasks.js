import { useState, useEffect, useCallback } from 'react'
import { taskApi } from '../api/taskApi'
import toast from 'react-hot-toast'

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 })
  const [loading, setLoading] = useState(true)
  const [statsLoading, setStatsLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    sort: 'newest',
  })

  // ── Fetch tasks ────────────────────────────────────────────────────────────
  const fetchTasks = useCallback(async (currentFilters) => {
    setLoading(true)
    setError(null)
    try {
      const params = {}
      if (currentFilters.search) params.search = currentFilters.search
      if (currentFilters.status !== 'all') params.status = currentFilters.status
      params.sort = currentFilters.sort
      const res = await taskApi.getAll(params)
      setTasks(res.data || [])
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Fetch stats ────────────────────────────────────────────────────────────
  const fetchStats = useCallback(async () => {
    setStatsLoading(true)
    try {
      const res = await taskApi.getStats()
      setStats(res.data)
    } catch {
      // stats are secondary — don't surface error
    } finally {
      setStatsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTasks(filters)
  }, [filters, fetchTasks])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  // ── CRUD operations ────────────────────────────────────────────────────────
  const createTask = async (data) => {
    const res = await taskApi.create(data)
    toast.success(res.message || 'Task created!')
    await Promise.all([fetchTasks(filters), fetchStats()])
    return res.data
  }

  const updateTask = async (id, data) => {
    const res = await taskApi.update(id, data)
    toast.success(res.message || 'Task updated!')
    await Promise.all([fetchTasks(filters), fetchStats()])
    return res.data
  }

  const updateStatus = async (id, status) => {
    const res = await taskApi.updateStatus(id, status)
    setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)))
    fetchStats()
    toast.success('Status updated')
    return res.data
  }

  const deleteTask = async (id) => {
    const res = await taskApi.delete(id)
    toast.success(res.message || 'Task deleted')
    setTasks((prev) => prev.filter((t) => t.id !== id))
    fetchStats()
  }

  const updateFilters = (next) => setFilters((prev) => ({ ...prev, ...next }))

  return {
    tasks,
    stats,
    loading,
    statsLoading,
    error,
    filters,
    updateFilters,
    createTask,
    updateTask,
    updateStatus,
    deleteTask,
    refresh: () => Promise.all([fetchTasks(filters), fetchStats()]),
  }
}
