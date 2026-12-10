import { IconCalendar, IconDumbbell, IconX } from '../icons'
import coachImage from '../../assets/coach.jpg'

type Props = {
  day: string
  focus?: string
  current: number
  total: number
  onQuit: () => void
}

export function SessionHeader({ day, focus, current, total, onQuit }: Props) {
  const pct = (current / total) * 100

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center gap-x-5 gap-y-3 px-4 md:px-8 py-3 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
      <div className="w-11 h-11 shrink-0 rounded-full overflow-hidden border-2 border-emerald-400">
        {/* Zoomed in so the circle frames the coach's face rather than the whole poster. */}
        <img src={coachImage} alt="Your workout coach" className="w-full h-full object-cover scale-[2.5] origin-[48%_0%]" />
      </div>
      <div className="hidden sm:flex items-center gap-2 pr-5 border-r border-emerald-400/40">
        <IconDumbbell size={28} className="text-emerald-400" />
        <span className="text-xl font-bold text-white">Weekly<span className="text-emerald-400">Fit</span></span>
      </div>
      <div className="flex items-center gap-3 min-w-0">
        <IconCalendar size={24} className="text-emerald-400 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs text-neutral-400 capitalize">{day}</p>
          <p className="text-sm font-semibold text-white truncate">{focus}</p>
        </div>
      </div>
      <div className="order-last w-full md:order-none md:w-auto md:flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full rounded-full bg-emerald-400 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
      <span className="ml-auto text-sm font-semibold text-white tabular-nums">{current} / {total}</span>
      <button
        type="button"
        onClick={onQuit}
        aria-label="Quit workout"
        title="Quit workout"
        className="text-neutral-500 hover:text-white transition-colors"
      >
        <IconX size={20} />
      </button>
    </header>
  )
}
