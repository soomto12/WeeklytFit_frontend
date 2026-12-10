import { useNavigate } from 'react-router-dom'
import ProfileWizard from '../components/ProfileWizard'
import ProfileSidePanel from '../components/ProfileSidePanel'
import { useUser } from '../context/UserContext'

/** Full-screen first-time profile setup, rendered outside the app navigation. */
function OnboardingPage() {
  const navigate = useNavigate()
  const { logout } = useUser()

  return (
    <div className="h-screen flex overflow-hidden bg-neutral-950">
      <div className="flex-1 overflow-y-auto flex flex-col px-6 py-6">
        <button type="button" onClick={logout} className="self-end text-sm text-neutral-500 hover:text-white transition-colors">
          Log out
        </button>
        <div className="w-full max-w-lg m-auto py-6">
          <p className="mb-4 text-sm text-neutral-400">
            Welcome to WeeklyFit! Let&apos;s set up your profile, one question at a time.
          </p>
          <ProfileWizard onComplete={() => navigate('/profile', { replace: true })} />
        </div>
      </div>
      <ProfileSidePanel />
    </div>
  )
}

export default OnboardingPage
