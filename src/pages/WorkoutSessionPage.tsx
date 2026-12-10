import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { usePlan } from '../context/PlanContext'
import { API_BASE_URL } from '../libs/config'
import { DAYS, type Day, type StepType } from '../libs/types'
import Spinner from '../components/Spinner'

const STEP_LABEL: Record<StepType, string> = {
  warmup: 'Warm-up',
  exercise: 'Work',
  rest: 'Rest',
  cooldown: 'Cool-down',
}

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

/** Full-screen, step-by-step coached session for one day of the plan. */
function WorkoutSessionPage() {
  const { day } = useParams<{ day: string }>()
  const navigate = useNavigate()
  const { aiResult, fetching, setDailyLogs } = usePlan()

  const [index, setIndex] = useState(0)
  const [remaining, setRemaining] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [marked, setMarked] = useState(false)

  const validDay = DAYS.find(d => d === day)
  const plan = validDay ? aiResult?.weeklyPlans?.[validDay] : undefined
  const session = plan?.session
  const steps = session?.steps ?? []
  const step = steps[index]

  // Reset the countdown whenever the step changes.
  useEffect(() => {
    if (step) setRemaining(step.durationSec)
  }, [step])

  const advance = () => {
    if (index >= steps.length - 1) setFinished(true)
    else setIndex(i => i + 1)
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

  const markDone = async () => {
    if (!aiResult || !validDay) return
    setMarked(true)
    setDailyLogs(prev => ({ ...prev, [validDay as Day]: 'done' }))
    try {
      await fetch(`${API_BASE_URL}/dailyLogs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ aiResultId: aiResult.id, day: validDay, status: 'done' }),
      })
    } catch (err) {
      console.error(err)
    }
  }

  if (fetching) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <Spinner size={36} />
      </div>
    )
  }

  if (!plan || plan.isRest || steps.length === 0) return <Navigate to="/generate" replace />

  const exercise = step?.exerciseId ? plan.exercises.find(e => e.id === step.exerciseId) : undefined
  // While resting, show the exercise coming up next so the person can prepare.
  const upcoming = step?.type === 'rest' ? steps.slice(index + 1).find(s => s.type !== 'rest') : undefined
  const upcomingExercise = upcoming?.exerciseId ? plan.exercises.find(e => e.id === upcoming.exerciseId) : undefined
  const media = (exercise ?? upcomingExercise)?.exerciseLibrary?.mediaUrl
  const instructions = (exercise ?? upcomingExercise)?.exerciseLibrary?.instructions ?? []

  if (finished) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-6">
        <div className="surface-card max-w-md w-full p-8 text-center flex flex-col gap-4">
          <p className="text-4xl">🎉</p>
          <h1 className="text-2xl font-bold text-white">Workout complete!</h1>
          <p className="text-sm text-neutral-400">{session?.coachOutro ?? `Great work on ${session?.focus}.`}</p>
          <button type="button" onClick={markDone} disabled={marked} className="btn-accent py-3 disabled:opacity-60">
            {marked ? 'Marked as done ✓' : 'Mark day as done'}
          </button>
          <button type="button" onClick={() => navigate('/generate')} className="btn-outline py-3">
            Back to workouts
          </button>
        </div>
      </div>
    )
  }

  const pct = ((index + 1) / steps.length) * 100

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div>
          <p className="text-xs uppercase tracking-wide text-neutral-500 capitalize">{plan.day}</p>
          <p className="text-white font-semibold">{session?.focus}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/generate')}
          className="text-sm text-neutral-500 hover:text-white transition-colors"
        >
          Quit
        </button>
      </header>

      <div className="h-1 bg-white/10">
        <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      <main className="flex-1 w-full max-w-xl mx-auto px-6 py-8 flex flex-col gap-6">
        {index === 0 && session?.coachIntro && (
          <p className="text-sm text-neutral-400 bg-white/3 border border-white/10 rounded-xl px-4 py-3">{session.coachIntro}</p>
        )}

        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span>Step {index + 1} of {steps.length}</span>
          {step.totalSets && step.totalSets > 1 && step.setNumber && <span>Set {step.setNumber} of {step.totalSets}</span>}
        </div>

        <div className="text-center flex flex-col gap-2">
          <span className={`self-center pill ${step.type === 'rest' ? 'pill-muted' : 'pill-accent'}`}>{STEP_LABEL[step.type]}</span>
          <h1 className="text-2xl font-bold text-white capitalize">{step.title}</h1>
          <p className="text-sm text-neutral-400">{step.instruction}</p>
        </div>

        <p className="text-center text-7xl font-extrabold text-emerald-400 tabular-nums">{fmt(remaining ?? step.durationSec)}</p>

        {media && (
          <img src={media} alt={(exercise ?? upcomingExercise)?.name} className="w-full max-h-72 object-contain rounded-xl bg-white" />
        )}

        {instructions.length > 0 && (
          <details className="surface-card px-5 py-4">
            <summary className="cursor-pointer text-sm font-semibold text-white">How to do it</summary>
            <ol className="mt-3 flex flex-col gap-2 text-sm text-neutral-400 list-decimal list-inside">
              {instructions.map((t, i) => <li key={i}>{t.replace(/^Step:\d+\s*/, '')}</li>)}
            </ol>
          </details>
        )}
      </main>

      <footer className="sticky bottom-0 bg-neutral-950 border-t border-white/10 px-6 py-4">
        <div className="max-w-xl mx-auto flex gap-3">
          <button type="button" disabled={index === 0} onClick={() => setIndex(i => i - 1)} className="btn-outline px-5 py-3 disabled:opacity-40">
            Back
          </button>
          <button
            type="button"
            onClick={() => {
              setStarted(true)
              setRunning(r => !r)
            }}
            className="flex-1 btn-outline py-3"
          >
            {running ? 'Pause' : started ? 'Resume' : 'Start'}
          </button>
          <button type="button" onClick={advance} className="flex-1 btn-accent py-3">
            {index === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </footer>
    </div>
  )
}

export default WorkoutSessionPage
