type Props = {
  message: string
  marked: boolean
  onMarkDone: () => void
  onExit: () => void
}

export function WorkoutComplete({ message, marked, onMarkDone, onExit }: Props) {
  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-6">
      <div className="surface-card max-w-md w-full p-8 text-center flex flex-col gap-4">
        <p className="text-4xl">🎉</p>
        <h1 className="text-2xl font-bold text-white">Workout complete!</h1>
        <p className="text-sm text-neutral-400">{message}</p>
        <button type="button" onClick={onMarkDone} disabled={marked} className="btn-accent py-3 disabled:opacity-60">
          {marked ? 'Marked as done ✓' : 'Mark day as done'}
        </button>
        <button type="button" onClick={onExit} className="btn-outline py-3">
          Back to workouts
        </button>
      </div>
    </div>
  )
}
