import { motion } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice.js'
import { useAuth } from '../hooks/useAuth.js'

function NavItem({ to, children, onClick, variant = 'light' }) {
	const activeClass =
		variant === 'light'
			? 'bg-gradient-to-r from-sky-400/20 via-sky-300/10 to-transparent text-[color:var(--brand-blue)] shadow-sm'
			: 'bg-gradient-to-r from-blue-500/25 via-blue-500/15 to-blue-500/10 text-sky-200 shadow-md'
	const inactiveClass =
		variant === 'light'
			? 'text-[color:var(--brand-navy)] opacity-90 hover:opacity-100 hover:text-[color:var(--brand-blue)] hover:bg-gradient-to-r hover:from-sky-400/10 hover:via-sky-300/5 hover:to-transparent'
			: 'text-sky-200/80 hover:bg-gradient-to-r hover:from-blue-500/10 hover:via-blue-500/5 hover:to-blue-500/10 hover:text-sky-200'

	return (
		<NavLink to={to} onClick={onClick}>
			{({ isActive }) => (
				<motion.div
					className={`relative rounded-xl px-4 py-2 text-base font-semibold tracking-wide transition-colors duration-500 ease-in-out ${
						isActive ? activeClass : inactiveClass
					}`}
					whileHover={{ y: -2, scale: 1.04 }}
					transition={{ duration: 0.35, ease: 'easeOut' }}
				>
					<span className="z-10 relative">{children}</span>
				</motion.div>
			)}
		</NavLink>
	)
}

export default function Navbar() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const { user } = useAuth()
	const adminLink = user?.isAdmin || user?.isOwner ? '/admin' : '/admin/login'
	const [scrolled, setScrolled] = useState(false)
	const [mobileOpen, setMobileOpen] = useState(false)

	useEffect(() => {
		if (!mobileOpen) {
			document.body.style.overflow = ''
			return
		}
		const prev = document.body.style.overflow
		document.body.style.overflow = 'hidden'
		return () => {
			document.body.style.overflow = prev
		}
	}, [mobileOpen])

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8)
		onScroll()
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	const navLinks = [
		{ to: '/', label: 'Home' },
		{ to: '/about', label: 'About' },
		{ to: '/services', label: 'Services' },
		{ to: '/gallery', label: 'Gallery' },
		{ to: '/contact', label: 'Contact' },
		...(user ? [{ to: '/orders', label: 'Orders' }] : []),
		...(!user ? [{ to: '/login', label: 'Login' }, { to: '/register', label: 'Sign up' }] : []),
		{ to: adminLink, label: 'Admin' },
	]

	return (
		<div
			className={
				`sticky top-0 z-40 transition-all duration-500 ease-in-out backdrop-blur-2xl shadow-lg bg-slate-950/70 sm:bg-white/90 ${scrolled ? 'border-b border-white/15 sm:border-black/10 shadow-black/30' : 'border-b border-white/10 sm:border-transparent'}`
			}
		>
			<div className="container-app flex items-center justify-between gap-3 py-3">
				<Link to="/" className="group inline-flex items-center">
					<div className="sm:hidden flex flex-col leading-tight">
						<div className="text-base font-extrabold tracking-tight text-sky-200 sm:text-[var(--brand-navy)]">
							Ashnaiy
						</div>
						<div className="text-[10px] font-semibold text-blue-200/90 sm:text-[var(--brand-blue)]">
							The Future of Fashion
						</div>
					</div>
					<div className="hidden sm:block">
						<div className="text-lg font-extrabold leading-tight tracking-tight text-[var(--brand-navy)]">
							Ashnaiy Clothing World
						</div>
						<div className="text-xs font-semibold text-[var(--brand-blue)]">
							The Future of Fashion
						</div>
					</div>
				</Link>

				{/* Desktop nav */}
				<div className="hidden items-center gap-2 lg:flex">
					{navLinks.map((l) => (
						<NavItem key={l.to} to={l.to}>{l.label}</NavItem>
					))}
				</div>

				{/* Mobile nav toggle */}
				<button
					className="lg:hidden btn-ghost p-2 z-10 text-blue-100 border-white/15 bg-white/10"
					onClick={() => setMobileOpen((v) => !v)}
					aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
				>
					{mobileOpen ? (
						<X className="h-7 w-7 text-blue-100" />
					) : (
						<Menu className="h-7 w-7 text-blue-100" />
					)}
				</button>

				<div className="hidden items-center gap-2 sm:flex">
					<Link to="/cart" className="btn-ghost" aria-label="Cart">
						<ShoppingBag className="h-5 w-5 text-[var(--brand-navy)]" />
					</Link>
					<Link to="/shop" className="btn-primary">
						Shop
					</Link>
					{user ? (
						<button
							type="button"
							onClick={() => {
								dispatch(logout())
								navigate('/', { replace: true })
							}}
							className="btn-ghost text-[var(--brand-navy)] border-black/10 bg-white/60"
						>
							Logout
						</button>
					) : (
						null
					)}
				</div>
			</div>

			{/* Mobile nav drawer */}
			{mobileOpen && (
				<motion.div
					initial={{ x: 300, opacity: 0 }}
					animate={{ x: 0, opacity: 1 }}
					exit={{ x: 300, opacity: 0 }}
					transition={{ type: 'spring', stiffness: 300, damping: 30 }}
					className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-2xl lg:hidden"
				>
					<div className="flex items-center justify-end p-4">
						<button
							className="btn-ghost p-2"
							onClick={() => setMobileOpen(false)}
							aria-label="Close menu"
						>
							<X className="h-6 w-6 text-sky-200" />
						</button>
					</div>

					<nav className="flex flex-col gap-2 px-4 pb-4">
						<NavItem to="/shop" variant="dark" onClick={() => setMobileOpen(false)}>
							Shop
						</NavItem>
						<NavItem to="/cart" variant="dark" onClick={() => setMobileOpen(false)}>
							Cart
						</NavItem>
						{navLinks.map((l) => (
							<NavItem key={l.to} to={l.to} variant="dark" onClick={() => setMobileOpen(false)}>
								{l.label}
							</NavItem>
						))}
					</nav>

					{user ? (
						<div className="px-4 pb-6">
							<button
								type="button"
								onClick={() => {
									setMobileOpen(false)
									dispatch(logout())
									navigate('/', { replace: true })
								}}
								className="btn-ghost w-full"
							>
								Logout
							</button>
						</div>
					) : null}
				</motion.div>
			)}
		</div>
	)
}

