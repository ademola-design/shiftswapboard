import { useState } from 'react'

const inputClasses =
  'w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100'

export function PostShiftForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [shiftDate, setShiftDate] = useState('')
  const [shiftTimeOfDay, setShiftTimeOfDay] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setValidationError(null)

    if (!name.trim() || !shiftDate || !shiftTimeOfDay) {
      setValidationError('Please fill in your name, the shift date, and the shift time.')
      return
    }

    const shiftTime = `${shiftDate}T${shiftTimeOfDay}:00`

    setSubmitting(true)
    const success = await onSubmit({
      name: name.trim(),
      shiftDate,
      shiftTime,
    })
    setSubmitting(false)

    if (success) {
      setName('')
      setShiftDate('')
      setShiftTimeOfDay('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
        Post a shift to give away
      </h2>

      {validationError && (
        <p className="text-sm text-red-600 dark:text-red-400">{validationError}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1 block text-gray-600 dark:text-gray-400">Your name</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Doe"
            className={inputClasses}
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-gray-600 dark:text-gray-400">Shift date</span>
          <input
            type="date"
            value={shiftDate}
            onChange={(event) => setShiftDate(event.target.value)}
            className={inputClasses}
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-gray-600 dark:text-gray-400">Shift time</span>
          <input
            type="time"
            value={shiftTimeOfDay}
            onChange={(event) => setShiftTimeOfDay(event.target.value)}
            className={inputClasses}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white sm:w-auto"
      >
        {submitting ? 'Posting...' : 'Post shift'}
      </button>
    </form>
  )
}
