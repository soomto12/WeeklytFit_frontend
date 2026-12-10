import type { Exercise } from '../../libs/types'
import { IconInfo } from '../icons'

/** Animation and written instructions for one exercise. */
export function ExerciseDemo({ exercise }: { exercise: Exercise | undefined }) {
  const media = exercise?.exerciseLibrary?.mediaUrl
  const instructions = exercise?.exerciseLibrary?.instructions ?? []

  return (
    <>
      {media && (
        <img src={media} alt={exercise?.name} className="w-full h-56 object-contain rounded-2xl bg-white" />
      )}

      {instructions.length > 0 && (
        <details open className="surface-card px-5 py-4">
          <summary className="cursor-pointer flex items-center gap-3 font-semibold text-white list-none [&::-webkit-details-marker]:hidden">
            <IconInfo size={20} className="text-emerald-400" />
            How to do it
          </summary>
          <ol className="mt-3 flex flex-col gap-2 text-sm text-neutral-300">
            {instructions.map((t, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-5 h-5 shrink-0 rounded-full border border-emerald-400 text-emerald-400 text-xs flex items-center justify-center">
                  {i + 1}
                </span>
                {t.replace(/^Step:\d+\s*/, '')}
              </li>
            ))}
          </ol>
        </details>
      )}
    </>
  )
}
