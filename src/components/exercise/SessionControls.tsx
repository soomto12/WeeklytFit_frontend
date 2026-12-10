import { IconArrowLeft, IconArrowRight, IconPause, IconPlay } from '../icons'

type Props = {
  isFirst: boolean
  isLast: boolean
  running: boolean
  started: boolean
  onBack: () => void
  onToggle: () => void
  onNext: () => void
}

export function SessionControls({ isFirst, isLast, running, started, onBack, onToggle, onNext }: Props) {
  return (
    <footer className="sticky bottom-0 z-20 bg-neutral-950 border-t border-white/10 px-4 md:px-8 py-4">
      <div className="max-w-3xl mx-auto flex gap-3 md:gap-6">
        <button
          type="button"
          disabled={isFirst}
          onClick={onBack}
          className="btn-outline flex-1 py-3 flex items-center justify-center gap-2 disabled:opacity-40"
        >
          <IconArrowLeft size={18} /> Back
        </button>
        <button type="button" onClick={onToggle} className="btn-outline flex-1 py-3 flex items-center justify-center gap-2">
          {running ? <IconPause size={18} /> : <IconPlay size={18} />}
          {running ? 'Pause' : started ? 'Resume' : 'Start'}
        </button>
        <button type="button" onClick={onNext} className="btn-accent flex-1 py-3 flex items-center justify-center gap-2">
          {isLast ? 'Finish' : 'Next'} <IconArrowRight size={18} />
        </button>
      </div>
    </footer>
  )
}
