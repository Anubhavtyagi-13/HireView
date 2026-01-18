import { useState, useEffect } from 'react'
import JobForm from './components/JobForm'
import JobList from './components/JobList'
import Dashboard from './components/Dashboard'
import { useTheme } from './hooks/useTheme'

function App() {
  const [jobs, setJobs] = useState([])
  const [filter, setFilter] = useState('All')
  const { isDark, toggleTheme } = useTheme()

  // Load jobs from localStorage on mount
  useEffect(() => {
    const savedJobs = localStorage.getItem('hireview-jobs')
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs))
    }
  }, [])

  // Save jobs to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem('hireview-jobs', JSON.stringify(jobs))
  }, [jobs])

  const addJob = (job) => {
    const newJob = {
      id: Date.now().toString(),
      ...job,
      dateAdded: new Date().toISOString()
    }
    setJobs([...jobs, newJob])
  }

  const updateJob = (id, updatedJob) => {
    setJobs(jobs.map(job => job.id === id ? { ...job, ...updatedJob } : job))
  }

  const deleteJob = (id) => {
    setJobs(jobs.filter(job => job.id !== id))
  }

  const filteredJobs = filter === 'All' 
    ? jobs 
    : jobs.filter(job => job.status === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-200">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
              HireView
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Track your job applications and manage your career journey
            </p>
          </div>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-3 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700"
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <span className="text-2xl">☀️</span>
            ) : (
              <span className="text-2xl">🌙</span>
            )}
          </button>
        </header>

        {/* Dashboard Summary */}
        <Dashboard jobs={jobs} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          {/* Job Form */}
          <div className="lg:col-span-1">
            <JobForm onAddJob={addJob} />
          </div>

          {/* Job List */}
          <div className="lg:col-span-2">
            <JobList 
              jobs={filteredJobs}
              filter={filter}
              onFilterChange={setFilter}
              onUpdateJob={updateJob}
              onDeleteJob={deleteJob}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
          Made by <span className="font-semibold text-gray-700 dark:text-gray-300">Anubhav Tyagi</span>
        </footer>
      </div>
    </div>
  )
}

export default App

