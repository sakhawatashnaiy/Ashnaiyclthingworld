import { useSelector } from 'react-redux'

export function useAuth() {
	const user = useSelector((state) => state.auth.user)
	return {
		user,
		isAuthenticated: Boolean(user),
		isOwner: user?.role === 'owner',
		isAdmin: user?.role === 'admin' || user?.role === 'owner',
		isManager: user?.role === 'manager',
	}
}

