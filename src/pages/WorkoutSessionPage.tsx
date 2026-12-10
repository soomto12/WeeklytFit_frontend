import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { usePlan } from '../context/PlanContext'
import { DAYS, type StepType } from '../libs/types'
import Spinner from '../components/Spinner'
import { CoachAvatar } from '../components/exercise/CoachAvatar'
import { CoachBubble } from '../components/exercise/CoachBubble'
import { CoachPanel } from '../components/exercise/CoachPanel'
import { ExerciseDemo } from '../components/exercise/ExerciseDemo'
import { SessionControls } from '../components/exercise/SessionControls'
import { SessionHeader } from '../components/exercise/SessionHeader'
import { StepInfo } from '../components/exercise/StepInfo'
import { StepTimer } from '../components/exercise/StepTimer'
import { WorkoutComplete } from '../components/exercise/WorkoutComplete'
import { useMarkDayDone } from '../components/exercise/useMarkDayDone'
import { useWorkoutTimer } from '../components/exercise/useWorkoutTimer'

const COACH_LINE: Record<StepType, string> = {
  warmup: "Ease into it. Let's get that body warm!",
  exercise: "Keep your core tight. You've got this!",
  rest: 'Breathe and recover. Get ready for the next one.',
  cooldown: 'Nice work. Slow it down and stretch it out.',
}

/** Full-screen, step-by-step coached session for one day of the plan. */
function WorkoutSessionPage() {
  const { day } = useParams<{ day: string }>()
  const navigate = useNavigate()
  const { aiResult, fetching } = usePlan()

  const validDay = DAYS.find(d => d === day)
  const plan = validDay ? aiResult?.weeklyPlans?.[validDay] : undefined
  const session = plan?.session
  const steps = session?.steps ?? []

  const { index, step, timeLeft, running, started, finished, advance, back, toggle } = useWorkoutTimer(steps)
  const { marked, markDone } = useMarkDayDone(validDay)

  const exit = () => navigate('/generate')

  if (fetching) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <Spinner size={36} />
      </div>
    )
  }

  if (!plan || plan.isRest || steps.length === 0) return <Navigate to="/generate" replace />

  if (finished) {
    return (
      <WorkoutComplete
        message={session?.coachOutro ?? `Great work on ${session?.focus}.`}
        marked={marked}
        onMarkDone={markDone}
        onExit={exit}
      />
    )
  }

  // While resting, show the exercise coming up next so the person can prepare.
  const shownStep = step.type === 'rest' ? steps.slice(index + 1).find(s => s.type !== 'rest') : step
  const exercise = plan.exercises.find(e => e.id === shownStep?.exerciseId)
  const coachIntro = index === 0 ? session?.coachIntro : null

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col bg-[radial-gradient(ellipse_at_top_right,rgba(52,211,153,0.10),transparent_55%)]">
      <SessionHeader day={plan.day} focus={session?.focus} current={index + 1} total={steps.length} onQuit={exit} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-6 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
        <CoachPanel message={coachIntro || COACH_LINE[step.type]} />

        <div className="w-full max-w-3xl mx-auto flex flex-col gap-4 min-w-0">
          {coachIntro && (
            <div className="lg:hidden flex flex-col items-start gap-3">
              <CoachBubble text={coachIntro} />
              <CoachAvatar />
            </div>
          )}
          <StepInfo step={step} current={index + 1} total={steps.length} />
          <StepTimer timeLeft={timeLeft} duration={step.durationSec} />
          <ExerciseDemo exercise={exercise} />
        </div>
      </main>

      <SessionControls
        isFirst={index === 0}
        isLast={index === steps.length - 1}
        running={running}
        started={started}
        onBack={back}
        onToggle={toggle}
        onNext={advance}
      />
    </div>
  )
}

export default WorkoutSessionPage
