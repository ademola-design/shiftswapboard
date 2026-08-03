export function ErrorBanner({ message, onDismiss }) {
  if (!message) return null

  return (
    <div
      role="alert"
      className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 font-medium text-red-700 hover:text-red-900 dark:text-red-300 dark:hover:text-red-100"
        aria-label="Dismiss error"
      >
        Dismiss
      </button>
    </div>
  )
}
