import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import MotionPage from '../../components/MotionPage.jsx'
import PageHero from '../../components/PageHero.jsx'
import Loader from '../../components/Loader.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import { useGetOrdersQuery } from '../../app/api/apiSlice.js'

export default function OrderList() {
	const user = useSelector((state) => state.auth.user)
	const { data: orders = [], isLoading } = useGetOrdersQuery({ email: user?.email })

	return (
		<MotionPage>
			<div className="space-y-6">
				<PageHero
					kicker="ORDERS 2026"
					title="Orders"
					subtitle="Your recent orders"
				>
					<Link to="/shop" className="btn-primary">
						Shop
					</Link>
				</PageHero>

				{isLoading ? (
					<div className="glass p-6">
						<Loader label="Loading orders…" />
					</div>
				) : orders.length === 0 ? (
					<div className="glass p-6 text-sm text-white/75">
						No orders yet. Checkout to create an order.
					</div>
				) : (
					<div className="space-y-4">
						{orders.map((o) => (
							<div key={o._id || o.id} className="glass p-5">
								<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
									<div>
										<div className="text-sm font-semibold">Order {o._id || o.id}</div>
										<div className="mt-1 text-xs text-blue-200/80 sm:text-white/60">
											{new Date(o.createdAt).toLocaleString()}
										</div>
									</div>
									<div className="flex items-center gap-3">
										<div className="rounded-xl border border-white/25 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur-xl">
											{o.status}
										</div>
										{o.payment?.method ? (
											<div className="rounded-xl border border-white/25 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur-xl">
												{o.payment.method}
											</div>
										) : null}
										<div className="text-sm font-bold">{formatPrice(o.total)}</div>
									</div>
								</div>

								<div className="mt-4 space-y-2">
									{o.items.map((i) => (
										<div key={i.productId} className="flex justify-between gap-3 text-sm">
											<div className="text-white/85">
												{i.title}{' '}
												<span className="text-blue-200/80 sm:text-white/60">× {i.quantity}</span>
											</div>
											<div className="text-white">
												{formatPrice(i.price * i.quantity)}
											</div>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</MotionPage>
	)
}

