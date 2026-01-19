import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'
import {
	decrementQty,
	incrementQty,
	removeFromCart,
	selectCartItems,
	selectCartSubtotal,
} from '../features/cart/cartSlice.js'
import { formatPrice } from '../utils/formatPrice.js'

export default function Cart() {
	const dispatch = useDispatch()
	const items = useSelector(selectCartItems)
	const subtotal = useSelector(selectCartSubtotal)

	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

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
					<div className="glass-strong mx-auto max-w-5xl p-6 sm:p-8">
						<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
									Your Cart
								</h1>
								<p className="mt-2 text-sm text-white sm:text-base">
									{items.length} item(s) — review your picks before checkout.
								</p>
							</div>
							<div className="flex flex-wrap gap-3">
								<Link to="/shop" className="btn-ghost">
									Continue shopping
								</Link>
								<Link
									to="/checkout"
									className={`btn-primary ${items.length === 0 ? 'pointer-events-none opacity-60' : ''}`}
								>
									Checkout
								</Link>
							</div>
						</div>
					</div>
				</motion.section>

				<motion.div
					className="grid gap-6 lg:grid-cols-3"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.15 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<div className="lg:col-span-2">
						<div className="glass p-6">
							<div className="flex items-center justify-between gap-3">
								<div>
									<div className="text-lg font-semibold">Items</div>
									<div className="text-sm text-white/75">{items.length} total</div>
								</div>
							</div>

						{items.length === 0 ? (
							<div className="mt-6 text-sm text-white/75">
								Your cart is empty.
							</div>
						) : (
							<div className="mt-6 space-y-4">
								{items.map((item) => (
									<div
										key={item.productId}
										className="glass flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
									>
										<img
											src={item.image}
											alt={item.title}
											className="h-20 w-28 rounded-xl object-cover"
										/>
										<div className="flex-1">
											<div className="font-semibold">{item.title}</div>
											<div className="mt-1 text-sm text-white/75">
												{formatPrice(item.price)}
											</div>
										</div>
										<div className="flex items-center gap-2">
											<button
												type="button"
												className="btn-ghost px-3"
												onClick={() => dispatch(decrementQty(item.productId))}
											>
												−
											</button>
											<div className="min-w-10 text-center text-sm font-semibold">
												{item.quantity}
											</div>
											<button
												type="button"
												className="btn-ghost px-3"
												onClick={() => dispatch(incrementQty(item.productId))}
											>
												+
											</button>
										</div>
										<button
											type="button"
											className="btn-ghost"
											onClick={() => dispatch(removeFromCart(item.productId))}
										>
											Remove
										</button>
									</div>
								))}
							</div>
						)}
						</div>
					</div>

					<div>
						<div className="glass p-6">
							<div className="text-lg font-semibold">Summary</div>
							<div className="mt-4 flex items-center justify-between text-sm">
								<span className="text-white/75">Subtotal</span>
								<span className="font-semibold">{formatPrice(subtotal)}</span>
							</div>
							<div className="mt-2 flex items-center justify-between text-sm">
								<span className="text-white/75">Shipping</span>
								<span className="font-semibold">Free</span>
							</div>
							<div className="mt-4 h-px bg-white/15" />
							<div className="mt-4 flex items-center justify-between">
								<span className="text-sm text-white/75">Total</span>
								<span className="text-lg font-bold">{formatPrice(subtotal)}</span>
							</div>
							<div className="mt-6">
								<Link
									to="/checkout"
									className={`btn-primary w-full ${
										items.length === 0 ? 'pointer-events-none opacity-50' : ''
									}`}
								>
									Checkout
								</Link>
							</div>
						</div>
					</div>
				</motion.div>
			</div>
		</MotionPage>
	)
}

