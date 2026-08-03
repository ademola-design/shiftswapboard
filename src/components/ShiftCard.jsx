import { useState } from 'react'
import { formatShiftDate, formatShiftTime } from '../lib/formatShift'

export function ShiftCard({ shift, onClaim }) {
  const [claimerName, setClaimerName] = useState('')
  const [claiming, setClaiming] = useState(false)

  const isOpen = !shift.claimed_by

  const handleClaim = async (event) => {
    event.preventDefault()
    if (!claimerName.trim()) return

    setClaiming(true)
    const success = await onClaim(shift.id, claimerName.trim())
    setClaiming(false)

    if (success) {
      setClaimerName('')
    }
  }

  return (
    <li className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-medium text-gray-900 dark:text-gray-100">{shift.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {formatShiftDate(shift.shift_date)} · {formatShiftTime(shift.shift_time)}
          </p>
        </div>

        {isOpen ? (
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            Open
          </span>
        ) : (
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            Claimed by {shift.claimed_by}
          </span>
        )}
      </div>

      {isOpen && (
        <form onSubmit={handleClaim} className="mt-3 flex flex-wrap gap-2">
          <input
            type="text"
            value={claimerName}
            onChange={(event) => setClaimerName(event.target.value)}
            placeholder="Your name"
            className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
          <button
            type="submit"
            disabled={claiming}
            className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
          >
            {claiming ? 'Claiming...' : 'Claim'}
          </button>
        </form>
      )}
    </li>
  )
}
