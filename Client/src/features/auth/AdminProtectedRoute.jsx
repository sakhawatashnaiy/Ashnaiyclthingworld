import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

export default function AdminProtectedRoute({ requireAdmin = true, requireOwner = false }) {
	const user = useSelector((state) => state.auth.user)
	const location = useLocation()

	if (!user) {
		return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
	}

	const legacyOwner = Boolean(user?.isOwner)
	if (requireOwner && user?.role !== 'owner' && !legacyOwner) {
		return <Navigate to="/access-denied" replace state={{ from: location.pathname }} />
	}

	const hasRole = ['owner', 'admin', 'manager'].includes(user?.role)
	const legacyAdmin = Boolean(user?.isAdmin) || legacyOwner
	if (requireAdmin && !hasRole && !legacyAdmin) {
		return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
	}

	return <Outlet />
}
