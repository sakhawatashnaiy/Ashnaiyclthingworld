import { useDispatch, useSelector } from 'react-redux'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { logout } from '../../features/auth/authSlice.js'

export default function AdminLayout() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const location = useLocation()
	const user = useSelector((state) => state.auth.user)

	function navLink(to, label) {
		const active = location.pathname === to
		return (
			<Link
				to={to}
				className={active ? 'btn-primary' : 'btn-ghost'}
			>
				{label}
			</Link>
		)
	}

	return (
		<div className="min-h-screen">
			<header className="sticky top-0 z-40">
				<div className="container-app py-4">
					<div className="glass p-4 sm:p-5">
						<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<div className="text-xs text-blue-200/80 sm:text-white/60">Admin</div>
								<div className="text-lg font-semibold tracking-tight text-white">
									Ashnaiy Clothing World
								</div>
							</div>

							<div className="flex flex-wrap items-center gap-2">
								{navLink('/admin/dashboard', 'Dashboard')}
								{navLink('/admin/products', 'Products')}
								{navLink('/admin/add/product', 'Add Product')}
								{navLink('/admin/delete-product', 'Delete Product')}
								<button
									type="button"
									className="btn-ghost"
									onClick={() => {
										dispatch(logout())
										navigate('/', { replace: true })
									}}
								>
									Sign out
								</button>
							</div>
						</div>

						{user?.email ? (
							<div className="mt-2 text-xs text-white/70">
								Signed in as <span className="text-white">{user.email}</span>
							</div>
						) : null}
					</div>
				</div>
			</header>

			<section className="container-app py-6 sm:py-10">
				<Outlet />
			</section>
		</div>
	)
}
