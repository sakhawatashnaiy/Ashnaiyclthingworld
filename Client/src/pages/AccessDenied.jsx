import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'

export default function AccessDenied() {
	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

	const user = useSelector((state) => state.auth.user)
	const location = useLocation()
	const ownerEmail = (import.meta.env.VITE_OWNER_EMAIL || 'owner@acw.com').toLowerCase()
	const fromPath = location.state?.from || '/'

	return (
		<MotionPage>
			<div className="space-y-14 py-10 sm:space-y-20 sm:py-14">
				<motion.section
					className="container-app"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.25 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
						<p className="text-xs font-semibold tracking-[0.35em] text-blue-200/80 sm:text-white/60">
							RESTRICTED
						</p>
						<h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
							Access denied
						</h1>
						<p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white sm:text-lg">
							You don’t have permission to view this page.
						</p>
						<div className="mt-6 flex w-full flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
							<Link to={fromPath} className="btn-ghost w-full sm:w-auto">
								Go back
							</Link>
							<Link to="/" className="btn-ghost w-full sm:w-auto">
								Home
							</Link>
							<Link to="/login" className="btn-primary w-full sm:w-auto">
								Login as owner
							</Link>
						</div>
					</div>
				</motion.section>

				<section className="container-app">
					<div className="mx-auto w-full max-w-lg">
						<div className="glass p-6 sm:p-8">
							<div className="text-xs text-blue-200/80 sm:text-white/60">Signed in</div>
							<div className="mt-1 text-sm font-semibold text-white">
								{user?.email || 'Not logged in'}
							</div>
							<div className="mt-2 text-xs text-blue-200/80 sm:text-white/60">
								Owner email: <span className="text-white">{ownerEmail}</span>
							</div>
						</div>
					</div>
				</section>
			</div>
		</MotionPage>
	)
}
