import { useEffect, useState } from 'react'
import type { WorkoutStep } from '../../libs/types'

/** Drives the session: current step, countdown, and the play/pause/next/back actions. */
export function useWorkoutTimer(steps: WorkoutStep[]) {
  const [index, setIndex] = useState(0)
  const [remaining, setRemaining] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)

  const step = steps[index]

  // Reset the countdown whenever the step changes.
  useEffect(() => {
    if (step) setRemaining(step.durationSec)
  }, [step])

  const advance = () => {
    if (index >= steps.length - 1) setFinished(true)
    else setIndex(i => i + 1)
  }

  const back = () => setIndex(i => i - 1)

  const toggle = () => {
    setStarted(true)
    setRunning(r => !r)
  }

  useEffect(() => {
    if (!running || finished || remaining === null) return
    if (remaining <= 0) {
      advance()
      return
    }
    const id = setTimeout(() => setRemaining(r => (r === null ? r : r - 1)), 1000)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, finished, remaining])

  const timeLeft = remaining ?? step?.durationSec ?? 0

  return { index, step, timeLeft, running, started, finished, advance, back, toggle }
}
