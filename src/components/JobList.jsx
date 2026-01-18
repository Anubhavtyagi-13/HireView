import { useState } from 'react'
import JobCard from './JobCard'

function JobList({ jobs, filter, onFilterChange, onUpdateJob, onDeleteJob }) {
  const statusOptions = ['All', 'Applied', 'Interview', 'Offer', 'Rejected']

  const getStatusColor = (status) => {
    const colors = {
      'Applied': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
      'Interview': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      'Offer': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      'Rejected': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    }
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Your Applications
          {filter !== 'All' && (
            <span className="ml-2 text-lg font-normal text-gray-600 dark:text-gray-400">
              ({jobs.length})
            </span>
          )}
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => onFilterChange(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status
                  ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Job Cards */}
      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {filter === 'All' 
              ? "No job applications yet. Add your first application above!"
              : `No applications with status "${filter}". Try a different filter.`
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onUpdate={onUpdateJob}
              onDelete={onDeleteJob}
              getStatusColor={getStatusColor}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default JobList

