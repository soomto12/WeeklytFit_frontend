import { useState } from 'react'
import { useForm, type FieldPath } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { workoutFormSchema, GOAL_PRESETS, EQUIPMENT_OPTIONS, type WorkoutFormData } from '../libs/types'
import { API_BASE_URL } from '../libs/config'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const LEVELS = [
  { value: 'beginner', label: 'Beginner', hint: 'New to training or getting back into it' },
  { value: 'intermidiate', label: 'Intermediate', hint: 'Train regularly and know the basics' },
  { value: 'expert', label: 'Expert', hint: 'Years of consistent training' },
] as const

const LOCATIONS = [
  { value: 'gym', label: 'Gym' },
  { value: 'homeWorkOut', label: 'Home' },
  { value: 'both', label: 'Both' },
] as const

type Step = {
  title: string
  hint?: string
  fields: FieldPath<WorkoutFormData>[]
}

const STEPS: Step[] = [
  { title: "What's your main fitness goal?", hint: 'Pick one or type your own.', fields: ['goal'] },
  { title: 'How old are you?', fields: ['age'] },
  { title: 'How tall are you?', hint: 'In centimetres.', fields: ['height'] },
  { title: 'And your current weight?', hint: 'In kilograms.', fields: ['weight'] },
  { title: 'How would you describe your experience?', fields: ['difficultLevel'] },
  { title: 'Where will you train?', fields: ['location'] },
  { title: 'What equipment do you have at home?', hint: 'Skip this if you only do bodyweight workouts.', fields: ['equipment'] },
  { title: 'Which days do you want to rest?', hint: 'Pick at least one.', fields: ['restDays'] },
  { title: 'When do you usually train?', hint: 'Optional. Helps us fit workouts into your day.', fields: ['startTime', 'endTime'] },
  { title: 'Any injuries or health issues?', hint: 'Optional. We will work around them.', fields: ['healthIssues'] },
]

const chip = (active: boolean) =>
  `px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
    active
      ? 'bg-emerald-400 text-neutral-950 border-emerald-400'
      : 'bg-white/3 text-neutral-400 border-white/10 hover:border-emerald-400/50'
  }`

function ProfileWizard({ onComplete }: { onComplete: (profile: WorkoutFormData) => void }) {
  const [step, setStep] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm<WorkoutFormData>({
    resolver: zodResolver(workoutFormSchema),
    defaultValues: { restDays: [], equipment: [], location: 'both' },
  })

  const goal = watch('goal') ?? ''
  const level = watch('difficultLevel')
  const location = watch('location')
  const restDays = watch('restDays') ?? []
  const equipment = watch('equipment') ?? []

  // Equipment only matters for home training, so gym-only users skip that question.
  const steps = location === 'gym' ? STEPS.filter(s => !s.fields.includes('equipment')) : STEPS
  const current = steps[step]
  const stepId = STEPS.indexOf(current)
  const isLast = step === steps.length - 1
  const stepError = current.fields
    .map(f => (errors as Record<string, { message?: string } | undefined>)[f]?.message)
    .find(Boolean)

  const toggle = (field: 'restDays' | 'equipment', value: string) => {
    const list = field === 'restDays' ? restDays : equipment
    setValue(field, list.includes(value) ? list.filter(v => v !== value) : [...list, value], { shouldValidate: true })
  }

  const next = async () => {
    if (await trigger(current.fields)) setStep(s => s + 1)
  }

  const submit = handleSubmit(async (data) => {
    setError(null)
    setSubmitting(true)
    const payload = {
      ...data,
      equipment: data.location === 'gym' ? [] : data.equipment,
      startTime: data.startTime || undefined,
      endTime: data.endTime || undefined,
      healthIssues: data.healthIssues?.trim() || undefined,
    }
    try {
      const res = await fetch(`${API_BASE_URL}/profile/post`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(payload),
      })
      const resData = await res.json().catch(() => null)
      if (!res.ok || !resData) {
        setError(resData?.message ?? `Server returned an empty or invalid response (HTTP ${res.status}). Please try again.`)
        return
      }
      onComplete(resData.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error.')
    } finally {
      setSubmitting(false)
    }
  })

  // Enter advances the step instead of submitting early.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLast) submit()
    else next()
  }

  return (
    <div className="max-w-lg mx-auto surface-card p-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
          <span>Step {step + 1} of {steps.length}</span>
          <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <div key={step} className="flex flex-col gap-5">
          <div>
            <h1 className="text-2xl font-bold text-white">{current.title}</h1>
            {current.hint && <p className="text-sm text-neutral-400 mt-1">{current.hint}</p>}
          </div>

          {stepId === 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {GOAL_PRESETS.map(p => (
                  <button key={p} type="button" onClick={() => setValue('goal', p, { shouldValidate: true })} className={chip(goal === p)}>
                    {p}
                  </button>
                ))}
              </div>
              <input {...register('goal')} type="text" autoFocus placeholder="Or type your own goal…" className="field-input" />
            </div>
          )}

          {stepId === 1 && <input {...register('age')} type="number" autoFocus placeholder="e.g. 25" className="field-input" />}
          {stepId === 2 && <input {...register('height')} type="number" autoFocus placeholder="e.g. 175" className="field-input" />}
          {stepId === 3 && <input {...register('weight')} type="number" autoFocus placeholder="e.g. 70" className="field-input" />}

          {stepId === 4 && (
            <div className="flex flex-col gap-2">
              {LEVELS.map(l => (
                <button
                  key={l.value}
                  type="button"
                  onClick={() => setValue('difficultLevel', l.value, { shouldValidate: true })}
                  className={`text-left px-4 py-3 rounded-xl border transition-colors ${
                    level === l.value ? 'bg-emerald-400/10 border-emerald-400' : 'bg-white/3 border-white/10 hover:border-emerald-400/50'
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{l.label}</p>
                  <p className="text-xs text-neutral-400">{l.hint}</p>
                </button>
              ))}
            </div>
          )}

          {stepId === 5 && (
            <div className="flex flex-wrap gap-2">
              {LOCATIONS.map(l => (
                <button key={l.value} type="button" onClick={() => setValue('location', l.value, { shouldValidate: true })} className={chip(location === l.value)}>
                  {l.label}
                </button>
              ))}
            </div>
          )}

          {stepId === 6 && (
            <div className="flex flex-wrap gap-2">
              {EQUIPMENT_OPTIONS.map(e => (
                <button key={e.value} type="button" onClick={() => toggle('equipment', e.value)} className={chip(equipment.includes(e.value))}>
                  {e.label}
                </button>
              ))}
            </div>
          )}

          {stepId === 7 && (
            <div className="flex flex-wrap gap-2">
              {DAYS.map(d => (
                <button key={d} type="button" onClick={() => toggle('restDays', d)} className={chip(restDays.includes(d))}>
                  {d.slice(0, 3)}
                </button>
              ))}
            </div>
          )}

          {stepId === 8 && (
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="field-label">From</label>
                <input {...register('startTime')} type="time" className="field-input" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="field-label">Until</label>
                <input {...register('endTime')} type="time" className="field-input" />
              </div>
            </div>
          )}

          {stepId === 9 && (
            <textarea
              {...register('healthIssues')}
              rows={4}
              autoFocus
              placeholder="e.g. bad knees, lower back pain…"
              className="field-input resize-none"
            />
          )}

          {stepError && <span className="field-error">{stepError}</span>}
        </div>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <div className="flex gap-3">
          {step > 0 && (
            <button type="button" onClick={() => setStep(s => s - 1)} className="flex-1 btn-outline py-3">
              Back
            </button>
          )}
          <button type="submit" disabled={submitting} className="flex-1 btn-accent py-3">
            {isLast ? (submitting ? 'Creating…' : 'Create profile') : 'Continue'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProfileWizard
