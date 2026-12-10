function ProfileSidePanel() {
  return (
        <div className="hidden lg:flex lg:w-[46%] overflow-y-auto bg-gradient-to-br from-gray-900 via-green-900 to-emerald-700 flex-col justify-between p-12 relative overflow-hidden shrink-0">
  
          {/* Ambient glow blobs */}
          <div className="absolute -top-36 -left-36 w-[420px] h-[420px] bg-green-500/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-36 -right-28 w-[380px] h-[380px] bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
  
          {/* Neural-network background SVG */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none" viewBox="0 0 500 700" fill="none" preserveAspectRatio="xMidYMid slice">
            <circle cx="75"  cy="110" r="7"  fill="white"/>
            <circle cx="210" cy="70"  r="5"  fill="white"/>
            <circle cx="360" cy="130" r="9"  fill="white"/>
            <circle cx="430" cy="290" r="6"  fill="white"/>
            <circle cx="310" cy="370" r="11" fill="white"/>
            <circle cx="145" cy="330" r="7"  fill="white"/>
            <circle cx="55"  cy="410" r="5"  fill="white"/>
            <circle cx="450" cy="470" r="8"  fill="white"/>
            <circle cx="255" cy="510" r="6"  fill="white"/>
            <circle cx="105" cy="570" r="7"  fill="white"/>
            <circle cx="390" cy="590" r="5"  fill="white"/>
            <circle cx="200" cy="640" r="9"  fill="white"/>
            <line x1="75"  y1="110" x2="210" y2="70"  stroke="white" strokeWidth="1"/>
            <line x1="210" y1="70"  x2="360" y2="130" stroke="white" strokeWidth="1"/>
            <line x1="360" y1="130" x2="430" y2="290" stroke="white" strokeWidth="1"/>
            <line x1="75"  y1="110" x2="145" y2="330" stroke="white" strokeWidth="1"/>
            <line x1="145" y1="330" x2="310" y2="370" stroke="white" strokeWidth="1"/>
            <line x1="310" y1="370" x2="430" y2="290" stroke="white" strokeWidth="1"/>
            <line x1="55"  y1="410" x2="145" y2="330" stroke="white" strokeWidth="1"/>
            <line x1="310" y1="370" x2="255" y2="510" stroke="white" strokeWidth="1"/>
            <line x1="450" y1="470" x2="255" y2="510" stroke="white" strokeWidth="1"/>
            <line x1="105" y1="570" x2="255" y2="510" stroke="white" strokeWidth="1"/>
            <line x1="390" y1="590" x2="255" y2="510" stroke="white" strokeWidth="1"/>
            <line x1="450" y1="470" x2="390" y2="590" stroke="white" strokeWidth="1"/>
            <line x1="105" y1="570" x2="200" y2="640" stroke="white" strokeWidth="1"/>
            <line x1="390" y1="590" x2="200" y2="640" stroke="white" strokeWidth="1"/>
            <line x1="360" y1="130" x2="310" y2="370" stroke="white" strokeWidth="1"/>
            <line x1="210" y1="70"  x2="145" y2="330" stroke="white" strokeWidth="1"/>
          </svg>
  
          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="bg-green-500/30 p-2.5 rounded-xl backdrop-blur-sm">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="1"  y="9"  width="3"  height="6" rx="1.5" fill="white"/>
                <rect x="4"  y="7"  width="2"  height="10" rx="1" fill="white"/>
                <rect x="6"  y="11" width="12" height="2" rx="1"  fill="white"/>
                <rect x="18" y="7"  width="2"  height="10" rx="1" fill="white"/>
                <rect x="20" y="9"  width="3"  height="6" rx="1.5" fill="white"/>
              </svg>
            </div>
            <span className="text-white text-xl font-bold tracking-wide">WeeklyFit</span>
          </div>
  
          {/* Headline + features */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"/>
              AI-Powered Fitness
            </div>
  
            <h2 className="text-[2.6rem] font-extrabold text-white leading-tight mb-4">
              Train Smarter.<br/>
              <span className="bg-gradient-to-r from-green-300 to-emerald-200 bg-clip-text text-transparent">
                Live Stronger.
              </span>
            </h2>
  
            <p className="text-green-100/75 text-sm leading-relaxed mb-10 max-w-[300px]">
              Personalised AI workout plans built around your body, your goals, and your lifestyle — no guesswork.
            </p>
  
            <div className="space-y-4">
              {([
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  title: 'Smart Plans',
                  desc: 'Tailored to your goals, schedule & fitness level',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2"/>
                      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  ),
                  title: 'AI Optimised',
                  desc: 'Recommendations that evolve as you improve',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  title: 'Track Progress',
                  desc: 'Stay consistent and hit milestones weekly',
                },
              ] as const).map((f) => (
                <div key={f.title} className="flex items-center gap-3">
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    {f.icon}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{f.title}</p>
                    <p className="text-green-200/65 text-xs">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
  
          {/* Bottom stats */}
          <div className="relative z-10 flex gap-8">
            {([
              { value: '10k+', label: 'Active users' },
              { value: '500+', label: 'Plans generated' },
              { value: '98%', label: 'Satisfaction' },
            ] as const).map((s) => (
              <div key={s.label}>
                <p className="text-white font-extrabold text-xl">{s.value}</p>
                <p className="text-green-300/60 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
  )
}

export default ProfileSidePanel
