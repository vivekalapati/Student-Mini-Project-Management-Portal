import { ClipboardList, Clock, Loader2, CheckCircle2 } from 'lucide-react'

const cards = [
  {
    key: 'total',
    label: 'Total Tasks',
    icon: ClipboardList,
    color: 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    ring: 'ring-indigo-100 dark:ring-indigo-900',
  },
  {
    key: 'pending',
    label: 'Pending',
    icon: Clock,
    color: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    ring: 'ring-amber-100 dark:ring-amber-900',
  },
  {
    key: 'inProgress',
    label: 'In Progress',
    icon: Loader2,
    color: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    ring: 'ring-blue-100 dark:ring-blue-900',
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    color: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
    ring: 'ring-emerald-100 dark:ring-emerald-900',
  },
]

export default function StatsBar({ stats, loading }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(({ key, label, icon: Icon, color, ring }) => (
        <div key={key} className={`card p-4 ring-1 ${ring} animate-fade-in`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</p>
              {loading ? (
                <div className="h-6 w-10 bg-gray-200 dark:bg-gray-600 rounded animate-pulse mt-0.5" />
              ) : (
                <p className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                  {stats[key] ?? 0}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
