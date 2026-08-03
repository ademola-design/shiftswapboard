import { useMemo, useState } from 'react'
import { useShifts } from './hooks/useShifts'
import { ErrorBanner } from './components/ErrorBanner'
import { PostShiftForm } from './components/PostShiftForm'
import { ShiftCard } from './components/ShiftCard'

const TABS = [
  { key: 'open', label: 'Open shifts' },
  { key: 'claimed', label: 'Claimed shifts' },
]

function App() {
  const { shifts, loading, error, clearError, postShift, claimShift } = useShifts()
  const [activeTab, setActiveTab] = useState('open')

  const openShifts = useMemo(() => shifts.filter((shift) => !shift.claimed_by), [shifts])
  const claimedShifts = useMemo(() => shifts.filter((shift) => shift.claimed_by), [shifts])

  const visibleShifts = activeTab === 'open' ? openShifts : claimedShifts

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Shift Swap Board</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Post a shift you need covered, or pick up one someone else has posted.
          </p>
        </header>

        <div className="mb-6">
          <ErrorBanner message={error} onDismiss={clearError} />
        </div>

        <div className="mb-8">
          <PostShiftForm onSubmit={postShift} />
        </div>

        <nav className="mb-4 flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-900">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                activeTab === tab.key
                  ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              {tab.label}
              {tab.key === 'open' && openShifts.length > 0 && (
                <span className="ml-1.5 text-xs text-gray-400">{openShifts.length}</span>
              )}
              {tab.key === 'claimed' && claimedShifts.length > 0 && (
                <span className="ml-1.5 text-xs text-gray-400">{claimedShifts.length}</span>
              )}
            </button>
          ))}
        </nav>

        {loading ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading shifts...</p>
        ) : visibleShifts.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {activeTab === 'open' ? 'No open shifts right now.' : 'No shifts have been claimed yet.'}
          </p>
        ) : (
          <ul className="space-y-3">
            {visibleShifts.map((shift) => (
              <ShiftCard key={shift.id} shift={shift} onClaim={claimShift} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
