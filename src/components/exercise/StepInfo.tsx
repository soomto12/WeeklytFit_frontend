import type { StepType, WorkoutStep } from '../../libs/types'

const STEP_LABEL: Record<StepType, string> = {
  warmup: 'Warm-up',
  exercise: 'Work',
  rest: 'Rest',
  cooldown: 'Cool-down',
}

type Props = {
  step: WorkoutStep
  current: number
  total: number
}

export function StepInfo({ step, current, total }: Props) {
  return (
    <div className="text-center flex flex-col items-center gap-2">
      <span className="pill pill-muted">Step {current} of {total}</span>
      <span className={`pill ${step.type === 'rest' ? 'pill-muted' : 'pill-accent'}`}>{STEP_LABEL[step.type]}</span>
      <h1 className="text-3xl md:text-4xl font-bold text-white capitalize">{step.title}</h1>
      <p className="text-neutral-300">{step.instruction}</p>
      {step.totalSets && step.totalSets > 1 && step.setNumber && (
        <p className="text-sm font-semibold text-emerald-400">Set {step.setNumber} of {step.totalSets}</p>
      )}
    </div>
  )
}
