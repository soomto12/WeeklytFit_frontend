import coachImage from '../../assets/coach.jpg'

export function CoachAvatar() {
  return (
    <div className="w-16 h-16 ml-4 shrink-0 rounded-full overflow-hidden border-2 border-emerald-400">
      {/* Zoomed in so the circle frames the coach's face rather than the whole poster. */}
      <img src={coachImage} alt="Your workout coach" className="w-full h-full object-cover scale-[2.5] origin-[48%_0%]" />
    </div>
  )
}
