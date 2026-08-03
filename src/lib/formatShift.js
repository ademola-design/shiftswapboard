export function formatShiftDate(shiftDate) {
  if (!shiftDate) return ''
  const [year, month, day] = shiftDate.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatShiftTime(shiftTime) {
  if (!shiftTime) return ''
  const date = new Date(shiftTime)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}
