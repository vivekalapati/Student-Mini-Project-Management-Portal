import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import { useEffect, useState } from 'react'

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
]

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
]

export default function FilterBar({ filters, onUpdate, onAdd }) {
  const [searchInput, setSearchInput] = useState(filters.search)

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      onUpdate({ search: searchInput })
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="card p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      {/* Search */}
      <div className="relative flex-1 min-w-0 w-full sm:w-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="search"
          placeholder="Search tasks by title or description…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="input pl-9 text-sm"
        />
      </div>

      {/* Status filter */}
      <div className="relative">
        <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <select
          value={filters.status}
          onChange={(e) => onUpdate({ status: e.target.value })}
          className="input pl-9 pr-8 text-sm w-44 appearance-none cursor-pointer"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div className="relative">
        <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <select
          value={filters.sort}
          onChange={(e) => onUpdate({ sort: e.target.value })}
          className="input pl-9 pr-8 text-sm w-44 appearance-none cursor-pointer"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Add task button */}
      <button onClick={onAdd} className="btn-primary text-sm shrink-0 flex items-center gap-1.5">
        <span className="text-lg leading-none">+</span> New Task
      </button>
    </div>
  )
}
