import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function toErrorMessage(error, fallback) {
  return error?.message ? error.message : fallback
}

export function useShifts() {
  const [shifts, setShifts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchShifts = useCallback(async () => {
    setLoading(true)
    const { data, error: fetchError } = await supabase
      .from('shifts')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(toErrorMessage(fetchError, 'Could not load shifts. Please try again.'))
    } else {
      setShifts(data)
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchShifts()
  }, [fetchShifts])

  const postShift = useCallback(
    async ({ name, shiftDate, shiftTime }) => {
      const { error: insertError } = await supabase.from('shifts').insert({
        name,
        shift_date: shiftDate,
        shift_time: shiftTime,
      })

      if (insertError) {
        setError(toErrorMessage(insertError, 'Could not post this shift. Please try again.'))
        return false
      }

      await fetchShifts()
      return true
    },
    [fetchShifts]
  )

  const claimShift = useCallback(
    async (shiftId, claimedBy) => {
      const { data, error: updateError } = await supabase
        .from('shifts')
        .update({ claimed_by: claimedBy })
        .eq('id', shiftId)
        .is('claimed_by', null)
        .select()

      if (updateError) {
        setError(toErrorMessage(updateError, 'Could not claim this shift. Please try again.'))
        return false
      }

      if (!data || data.length === 0) {
        setError('This shift was just claimed by someone else.')
        await fetchShifts()
        return false
      }

      await fetchShifts()
      return true
    },
    [fetchShifts]
  )

  return {
    shifts,
    loading,
    error,
    clearError: () => setError(null),
    postShift,
    claimShift,
  }
}
