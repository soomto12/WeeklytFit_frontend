import { IconClock } from '../icons'

const RING = 2 * Math.PI * 36

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

export function StepTimer({ timeLeft, duration }: { timeLeft: number; duration: number }) {
  const fraction = duration > 0 ? timeLeft / duration : 0

  return (
    <div className="flex items-center justify-center gap-6">
      <div className="relative w-20 h-20 shrink-0 text-emerald-400">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="4" opacity="0.15" />
          <circle
            cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"
            strokeDasharray={RING} strokeDashoffset={RING * (1 - fraction)}
          />
        </svg>
        <IconClock size={28} className="absolute inset-0 m-auto" />
      </div>
      <p className="text-7xl md:text-8xl font-extrabold text-emerald-400 tabular-nums drop-shadow-[0_0_20px_rgba(52,211,153,0.35)]">
        {fmt(timeLeft)}
      </p>
    </div>
  )
}
