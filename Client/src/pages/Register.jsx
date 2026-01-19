import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'
import { loginSuccess } from '../features/auth/authSlice.js'
import { useRegisterUserMutation } from '../app/api/apiSlice.js'

export default function Register() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const user = useSelector((state) => state.auth.user)

	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [message, setMessage] = useState('')
	const [registerUser, { isLoading }] = useRegisterUserMutation()
	const ownerEmail = (import.meta.env.VITE_OWNER_EMAIL || 'owner@acw.com').toLowerCase()

	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

	if (user) return <Navigate to="/" replace />

	async function onSubmit(e) {
		e.preventDefault()
		setMessage('')
		try {
			const normalizedEmail = (email || '').toLowerCase()
			const isOwner = normalizedEmail === ownerEmail
			const isAdmin = isOwner || normalizedEmail.includes('admin')

			const result = await registerUser({ name, email, password }).unwrap()
			const userFromApi = result?.user
			dispatch(
				loginSuccess({
					user: {
						...(userFromApi || { name: name || 'User', email }),
						isAdmin,
						isOwner,
					},
					token: result?.token || null,
				}),
			)
			navigate('/', { replace: true })
		} catch (err) {
			setMessage(err?.data?.message || 'Failed to create account.')
		}
	}

	return (
		<MotionPage>
			<div className="py-10 sm:py-14">
				<motion.div
					className="mx-auto w-full max-w-md"
					variants={fadeUp}
					initial="hidden"
					animate="show"
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<div className="glass p-6 sm:p-8">
						<div className="text-xl font-semibold">Register</div>
						<div className="mt-1 text-sm text-white">Join Ashnaiy Clothing World.</div>

					<form onSubmit={onSubmit} className="mt-6 space-y-4">
						<div>
								<label className="text-xs text-white/70">Name</label>
							<input
								className="input mt-1"
								value={name}
								onChange={(e) => setName(e.target.value)}
								placeholder="Your name"
								required
							/>
						</div>
						<div>
								<label className="text-xs text-white/70">Email</label>
							<input
								className="input mt-1"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@example.com"
								required
							/>
						</div>
						<div>
								<label className="text-xs text-white/70">Password</label>
							<input
								className="input mt-1"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								type="password"
								placeholder="••••••••"
								required
							/>
						</div>

						{message ? <div className="text-sm text-white/80">{message}</div> : null}

						<button type="submit" className={`btn-primary w-full ${isLoading ? 'opacity-60' : ''}`} disabled={isLoading}>
							{isLoading ? 'Creating…' : 'Create account'}
						</button>
					</form>

						<div className="mt-6 text-center text-sm text-white/75">
						Already have an account?{' '}
							<Link to="/login" className="text-white hover:underline">
							Login
						</Link>
					</div>
					</div>
				</motion.div>
			</div>
		</MotionPage>
	)
}

