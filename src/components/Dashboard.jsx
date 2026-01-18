import { useMemo } from 'react'

function Dashboard({ jobs }) {
  const stats = useMemo(() => {
    const total = jobs.length
    const applied = jobs.filter(j => j.status === 'Applied').length
    const interview = jobs.filter(j => j.status === 'Interview').length
    const offer = jobs.filter(j => j.status === 'Offer').length
    const rejected = jobs.filter(j => j.status === 'Rejected').length

    return { total, applied, interview, offer, rejected }
  }, [jobs])

  const statCards = [
    { label: 'Total Applications', value: stats.total, color: 'bg-blue-500', icon: '📊' },
    { label: 'Applied', value: stats.applied, color: 'bg-indigo-500', icon: '📝' },
    { label: 'Interview', value: stats.interview, color: 'bg-yellow-500', icon: '💼' },
    { label: 'Offer', value: stats.offer, color: 'bg-green-500', icon: '🎉' },
    { label: 'Rejected', value: stats.rejected, color: 'bg-red-500', icon: '❌' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">{stat.icon}</span>
            <div className={`${stat.color} w-3 h-3 rounded-full`}></div>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {stat.value}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

export default Dashboard

