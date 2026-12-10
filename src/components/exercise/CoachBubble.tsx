import { IconZap } from '../icons'

export function CoachBubble({ text }: { text: string }) {
  return (
    <div className="relative rounded-2xl border border-emerald-400 bg-neutral-950 px-4 py-3 flex gap-3">
      <IconZap size={18} className="text-emerald-400 shrink-0 mt-0.5" />
      <p className="text-sm text-white">{text}</p>
      <span className="absolute -bottom-1.5 left-10 w-3 h-3 rotate-45 bg-neutral-950 border-r border-b border-emerald-400" />
    </div>
  )
}
