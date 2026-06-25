export default function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card p-5 space-y-3 animate-pulse">
          <div className="flex justify-between items-start gap-2">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            <div className="flex gap-1">
              <div className="h-7 w-7 bg-gray-200 dark:bg-gray-700 rounded-lg" />
              <div className="h-7 w-7 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            </div>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
          <div className="flex gap-2 pt-1">
            <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
            <div className="h-5 w-12 bg-gray-200 dark:bg-gray-700 rounded-full" />
          </div>
          <div className="h-3 bg-gray-100 dark:bg-gray-700/50 rounded w-1/3 mt-2" />
        </div>
      ))}
    </div>
  )
}
