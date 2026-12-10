import { Navigate, Outlet } from 'react-router-dom'
import { useUser } from '../context/UserContext'

function GuestRoute() {
  const { token, isNewUser } = useUser()

  if (token) {
    return <Navigate to={isNewUser ? '/onboarding' : '/home'} replace />
  }

  return <Outlet />
}

export default GuestRoute
