import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import MotionPage from '../../components/MotionPage.jsx'
import { loginSuccess } from '../../features/auth/authSlice.js'
import { useLoginUserMutation } from '../../app/api/apiSlice.js'

export default function AdminLogin() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const location = useLocation()
	const user = useSelector((state) => state.auth.user)
	const [loginUser, { isLoading }] = useLoginUserMutation()

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')

	if (user?.role === 'owner' || user?.role === 'admin' || user?.role === 'manager' || user?.isAdmin || user?.isOwner) {
		return <Navigate to="/admin/dashboard" replace />
	}

	async function onSubmit(e) {
		e.preventDefault()
		setError('')
		try {
			const result = await loginUser({ email, password }).unwrap()
			if (result?.user && result?.token) {
				dispatch(loginSuccess({ user: result.user, token: result.token }))
				navigate(location.state?.from || '/admin/dashboard', { replace: true })
			} else {
				setError('Unexpected response from server.')
			}
		} catch (err) {
			const msg = err?.data?.message || err?.error || 'Login failed.'
			const allowDevAdmin = String(import.meta.env.VITE_ALLOW_DEV_ADMIN || '').toLowerCase() === 'true'
			if (allowDevAdmin) {
				// Dev-only fallback: grant admin role locally when server is unavailable
				const name = email.split('@')[0] || 'Admin'
				dispatch(
					loginSuccess({
						user: { id: 'dev-admin', name, email, role: 'admin' },
						token: 'dev-token',
					}),
				)
				navigate(location.state?.from || '/admin/dashboard', { replace: true })
			} else {
				setError(msg)
			}
		}
	}

	return (
		<MotionPage>
			<div className="mx-auto w-full max-w-md">
				<div className="glass p-6 sm:p-8">
					<div className="text-xs text-blue-200/80 sm:text-white/60">Admin</div>
					<div className="mt-1 text-xl font-semibold">Sign in</div>
					<div className="mt-1 text-sm text-white/75">Demo admin login — any email works locally; owner email is marked as owner.</div>

					<form onSubmit={onSubmit} className="mt-6 space-y-4">
						<div>
							<label className="text-xs text-white/70">Email</label>
							<input className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" />
						</div>
						<div>
							<label className="text-xs text-white/70">Password</label>
							<input
								className="input mt-1"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								type="password"
								placeholder="••••••••"
							/>
						</div>

						{error ? <div className="text-sm text-red-600">{error}</div> : null}

						<button type="submit" className="btn-primary w-full" disabled={isLoading}>{isLoading ? 'Signing in…' : 'Sign in'}</button>
					</form>
				</div>
			</div>
		</MotionPage>
	)
}
