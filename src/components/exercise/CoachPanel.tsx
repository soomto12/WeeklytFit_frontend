import coachImage from '../../assets/coach.jpg'
import { CoachBubble } from './CoachBubble'

/** Desktop-only side panel with the instructor and their speech bubble. */
export function CoachPanel({ message }: { message: string }) {
  return (
    <aside className="hidden lg:flex flex-col gap-4 sticky top-23 h-[calc(100vh-12.5rem)] min-h-105 surface-card p-4">
      <CoachBubble text={message} />
      <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden">
        <img src={coachImage} alt="Your WeeklyFit workout coach" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent px-4 pt-16 pb-4">
          <p className="text-sm font-semibold text-emerald-400">Your Workout Coach</p>
          <p className="text-sm text-neutral-300">Push harder. Get stronger.</p>
        </div>
      </div>
    </aside>
  )
}
