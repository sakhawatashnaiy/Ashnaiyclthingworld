import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

export default function ProtectedRoute({ requireAdmin = false, requireOwner = false }) {
	const user = useSelector((state) => state.auth.user)
	const location = useLocation()

	if (!user) {
		return <Navigate to="/login" replace state={{ from: location.pathname }} />
	}

	if (requireAdmin && !user?.isAdmin) {
		return <Navigate to="/" replace />
	}

	if (requireOwner && !user?.isOwner) {
		return <Navigate to="/access-denied" replace state={{ from: location.pathname }} />
	}

	return <Outlet />
}

