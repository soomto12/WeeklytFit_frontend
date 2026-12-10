import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import type { WorkoutFormData } from '../libs/types'
import { API_BASE_URL } from '../libs/config'
import ProfileCard from '../components/ProfileCard'
import EditProfileModal from '../components/EditProfileModal'
import Spinner from '../components/Spinner'

function ProfilePage() {
  const [profile, setProfile] = useState<WorkoutFormData | null>(null)
  const [isEdit, setIsEdit] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/profile/me`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        })
        const resData = await res.json()
        // A failed response means no profile yet: send them to onboarding.
        if (res.ok) setProfile(resData.data)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProfile()
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24">
        <Spinner size={36} />
        <p className="text-sm text-neutral-500">Loading your profile…</p>
      </div>
    )
  }

  if (!profile) return <Navigate to="/onboarding" replace />

  return (
    <div className="px-4 md:px-8 py-8">
      <div className="max-w-6xl mx-auto">
        {isEdit && (
          <EditProfileModal
            profile={profile}
            onClose={() => setIsEdit(false)}
            onSave={(updated) => { setProfile(updated); setIsEdit(false) }}
          />
        )}
        <ProfileCard profile={profile} onEdit={() => setIsEdit(true)} />
      </div>
    </div>
  )
}

export default ProfilePage
