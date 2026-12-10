import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { workoutFormSchema, GOAL_PRESETS, EQUIPMENT_OPTIONS, type WorkoutFormData } from '../libs/types'
import { API_BASE_URL } from '../libs/config'
import { IconX } from './icons'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const inputClass = 'field-input'
const labelClass = 'field-label'
const errorClass = 'field-error'

type Props = {
  profile: WorkoutFormData
  onClose: () => void
  onSave: (data: WorkoutFormData) => void
}

function EditProfileModal({ profile, onClose, onSave }: Props) {
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<WorkoutFormData>({
    resolver: zodResolver(workoutFormSchema),
    // The API returns null for unset fields and may hold old equipment values; the form accepts neither.
    defaultValues: {
      ...profile,
      healthIssues: profile.healthIssues ?? '',
      startTime: profile.startTime ?? '',
      endTime: profile.endTime ?? '',
      equipment: profile.equipment?.filter(item => EQUIPMENT_OPTIONS.some(o => o.value === item)) ?? [],
    },
  })

  const selectedDays = watch('restDays') ?? []
  const currentGoal = watch('goal') ?? ''
  const selectedEquipment = watch('equipment') ?? []

  const toggleEquipment = (item: string) => {
    setValue('equipment', selectedEquipment.includes(item) ? selectedEquipment.filter(e => e !== item) : [...selectedEquipment, item])
  }

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setValue('restDays', selectedDays.filter(d => d !== day))
    } else {
      setValue('restDays', [...selectedDays, day])
    }
  }

  const onSubmit: SubmitHandler<WorkoutFormData> = async (data) => {
    setError(null)
    const token = localStorage.getItem('token')
    // The backend rejects empty time strings, so leave unset times out.
    const payload = { ...data, startTime: data.startTime || undefined, endTime: data.endTime || undefined }
    try {
      const res = await fetch(`${API_BASE_URL}/profile/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      const resData = await res.json()
      if (!res.ok) {
        setError(resData.message ?? 'Something went wrong.')
        return
      }
      // The update endpoint returns only a count, so keep the submitted values.
      onSave({ ...profile, ...data })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="bg-neutral-950 border border-white/10 rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 relative">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Edit Profile</h2>
          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-white transition-colors"
          >
            <IconX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

          <div className="flex flex-col gap-2">
            <label className={labelClass}>Goal <span className="text-red-400">*</span></label>
            <div className="flex flex-wrap gap-2">
              {GOAL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setValue('goal', preset, { shouldValidate: true })}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    currentGoal === preset
                      ? 'bg-emerald-400 text-neutral-950 border-emerald-400'
                      : 'bg-white/3 text-neutral-400 border-white/10 hover:border-emerald-400/50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
            <input {...register('goal')} type="text" placeholder="Or type your own goal…" className={inputClass} />
            {errors.goal && <span className={errorClass}>{errors.goal.message}</span>}
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelClass}>Age <span className="text-red-400">*</span></label>
            <input {...register('age')} type="number" placeholder="e.g. 25" className={inputClass} />
            {errors.age && <span className={errorClass}>{errors.age.message}</span>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Weight (kg) <span className="text-red-400">*</span></label>
              <input {...register('weight')} type="number" placeholder="e.g. 70" className={inputClass} />
              {errors.weight && <span className={errorClass}>{errors.weight.message}</span>}
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Height (cm) <span className="text-red-400">*</span></label>
              <input {...register('height')} type="number" placeholder="e.g. 175" className={inputClass} />
              {errors.height && <span className={errorClass}>{errors.height.message}</span>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Training from</label>
              <input {...register('startTime')} type="time" className={inputClass} />
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Training until</label>
              <input {...register('endTime')} type="time" className={inputClass} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className={labelClass}>Equipment <span className="text-neutral-500 font-normal">(none = bodyweight only)</span></label>
            <div className="flex flex-wrap gap-2">
              {EQUIPMENT_OPTIONS.map(({ value: item, label }) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleEquipment(item)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    selectedEquipment.includes(item)
                      ? 'bg-emerald-400 text-neutral-950 border-emerald-400'
                      : 'bg-white/3 text-neutral-400 border-white/10 hover:border-emerald-400/50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className={labelClass}>Workout Location <span className="text-red-400">*</span></label>
            <div className="flex gap-3">
              {(['gym', 'homeWorkOut', 'both'] as const).map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input {...register('location')} type="radio" value={opt} className="accent-emerald-400" />
                  <span className="text-sm text-neutral-300">
                    {opt === 'homeWorkOut' ? 'Home' : opt === 'both' ? 'Both' : 'Gym'}
                  </span>
                </label>
              ))}
            </div>
            {errors.location && <span className={errorClass}>{errors.location.message}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label className={labelClass}>Difficulty Level <span className="text-red-400">*</span></label>
            <div className="flex gap-3">
              {(['beginner', 'intermidiate', 'expert'] as const).map((level) => (
                <label key={level} className="flex items-center gap-2 cursor-pointer">
                  <input {...register('difficultLevel')} type="radio" value={level} className="accent-emerald-400" />
                  <span className="text-sm text-neutral-300 capitalize">{level}</span>
                </label>
              ))}
            </div>
            {errors.difficultLevel && <span className={errorClass}>{errors.difficultLevel.message}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label className={labelClass}>Rest Days <span className="text-red-400">*</span></label>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    selectedDays.includes(day)
                      ? 'bg-emerald-400 text-neutral-950 border-emerald-400'
                      : 'bg-white/3 text-neutral-400 border-white/10 hover:border-emerald-400/50'
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
            {errors.restDays && <span className={errorClass}>{errors.restDays.message}</span>}
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelClass}>Health Issues / Injuries</label>
            <textarea
              {...register('healthIssues')}
              rows={3}
              placeholder="e.g. bad knees, lower back pain…"
              className={`${inputClass} resize-none`}
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-outline py-3"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-accent py-3"
            >
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default EditProfileModal
