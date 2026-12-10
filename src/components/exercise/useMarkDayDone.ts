import { useState } from 'react'
import { usePlan } from '../../context/PlanContext'
import { API_BASE_URL } from '../../libs/config'
import type { Day } from '../../libs/types'

/** Logs the given day as done, updating the UI before the request finishes. */
export function useMarkDayDone(day: Day | undefined) {
  const { aiResult, setDailyLogs } = usePlan()
  const [marked, setMarked] = useState(false)

  const markDone = async () => {
    if (!aiResult || !day) return
    setMarked(true)
    setDailyLogs(prev => ({ ...prev, [day]: 'done' }))
    try {
      await fetch(`${API_BASE_URL}/dailyLogs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ aiResultId: aiResult.id, day, status: 'done' }),
      })
    } catch (err) {
      console.error(err)
    }
  }

  return { marked, markDone }
}
