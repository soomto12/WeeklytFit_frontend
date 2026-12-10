import { useNavigate } from 'react-router-dom'
import type { DayPlan } from '../../libs/types'
import { IconArrowRight, IconClock } from '../icons'

/** Shown only when the selected day has a coached session with steps. */
export function StartWorkoutCard({ plan }: { plan: DayPlan }) {
  const navigate = useNavigate()
  const session = plan.session

  if (plan.isRest || !session || session.steps.length === 0) return null

  return (
    <div className="surface-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-400 mb-1">Today&apos;s session</p>
        <p className="text-white font-semibold text-lg">{session.focus}</p>
        <p className="flex items-center gap-1.5 text-sm text-neutral-400 mt-1">
          <IconClock size={14} />
          {session.totalMinutes} min · {session.steps.length} steps
          {session.startTime && ` · starts ${session.startTime}`}
        </p>
      </div>
      <button
        type="button"
        onClick={() => navigate(`/workout/${plan.day}`)}
        className="btn-accent px-6 py-3 flex items-center justify-center gap-2"
      >
        Start Workout
        <IconArrowRight size={16} />
      </button>
    </div>
  )
}
