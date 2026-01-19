import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'
import { clearCart, selectCartItems, selectCartSubtotal } from '../features/cart/cartSlice.js'
import { formatPrice } from '../utils/formatPrice.js'
import { useCreateOrderMutation } from '../app/api/apiSlice.js'

export default function Checkout() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const user = useSelector((state) => state.auth.user)
	const items = useSelector(selectCartItems)
	const subtotal = useSelector(selectCartSubtotal)
	const [createOrder] = useCreateOrderMutation()

	const [name, setName] = useState(user?.name || '')
	const [address, setAddress] = useState('')
	const [city, setCity] = useState('')
	const [phone, setPhone] = useState('')
	const [paymentMethod, setPaymentMethod] = useState('cod')
	const [isPlacing, setIsPlacing] = useState(false)

	const canPlace = items.length > 0 && name && address && city && phone && paymentMethod

	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

	async function placeOrder(e) {
		e.preventDefault()
		if (!canPlace) return

		setIsPlacing(true)
		try {
			await createOrder({
				user: { email: user?.email || 'user@example.com', name },
				shipping: { name, address, city, phone },
				payment: { method: paymentMethod },
				items: items.map((i) => ({
					productId: i.productId,
					title: i.title,
					price: i.price,
					quantity: i.quantity,
					image: i.image,
				})),
				total: subtotal,
			}).unwrap()

			dispatch(clearCart())
			navigate('/orders', { replace: true })
		} finally {
			setIsPlacing(false)
		}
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
									Checkout
								</h1>
								<p className="mt-2 text-sm text-white sm:text-base">
									Enter shipping details and place your order (demo).
								</p>
							</div>
							<div className="flex flex-wrap gap-3">
								<Link to="/cart" className="btn-ghost">
									Back to cart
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
				<form onSubmit={placeOrder} className="lg:col-span-2">
					<div className="glass p-6">
							<div className="text-xl font-semibold">Shipping details</div>
							<div className="mt-1 text-sm text-white/75">All fields are required to place the order.</div>

						<div className="mt-6 grid gap-4 sm:grid-cols-2">
							<div className="sm:col-span-2">
									<label className="text-xs text-white/70">Full name</label>
								<input
									className="input mt-1"
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="Your name"
								/>
							</div>
							<div className="sm:col-span-2">
									<label className="text-xs text-white/70">Address</label>
								<input
									className="input mt-1"
									value={address}
									onChange={(e) => setAddress(e.target.value)}
									placeholder="Street, area"
								/>
							</div>
							<div>
									<label className="text-xs text-white/70">City</label>
								<input
									className="input mt-1"
									value={city}
									onChange={(e) => setCity(e.target.value)}
									placeholder="City"
								/>
							</div>
							<div>
									<label className="text-xs text-white/70">Phone</label>
								<input
									className="input mt-1"
									value={phone}
									onChange={(e) => setPhone(e.target.value)}
									placeholder="Phone number"
								/>
							</div>
						</div>

						<div className="mt-6">
							<div className="text-sm font-semibold">Payment method</div>
							<div className="mt-2 grid gap-2 sm:grid-cols-2">
								<label className="glass flex cursor-pointer items-center gap-3 p-3">
									<input
										type="radio"
										name="payment"
										checked={paymentMethod === 'card'}
										onChange={() => setPaymentMethod('card')}
									/>
									<span className="text-sm text-white">Card</span>
								</label>
								<label className="glass flex cursor-pointer items-center gap-3 p-3">
									<input
										type="radio"
										name="payment"
										checked={paymentMethod === 'easypaisa'}
										onChange={() => setPaymentMethod('easypaisa')}
									/>
									<span className="text-sm text-white">Easypaisa</span>
								</label>
								<label className="glass flex cursor-pointer items-center gap-3 p-3">
									<input
										type="radio"
										name="payment"
										checked={paymentMethod === 'jazzcash'}
										onChange={() => setPaymentMethod('jazzcash')}
									/>
									<span className="text-sm text-white">JazzCash</span>
								</label>
								<label className="glass flex cursor-pointer items-center gap-3 p-3">
									<input
										type="radio"
										name="payment"
										checked={paymentMethod === 'cod'}
										onChange={() => setPaymentMethod('cod')}
									/>
									<span className="text-sm text-white">Cash on delivery</span>
								</label>
							</div>
							<div className="mt-2 text-xs text-white/70">
								Demo checkout: no real payment is processed.
							</div>
						</div>

						<div className="mt-6 flex flex-wrap gap-3">
							<button
								type="submit"
								className={`btn-primary ${
									!canPlace || isPlacing ? 'opacity-60' : ''
								}`}
								disabled={!canPlace || isPlacing}
							>
								{isPlacing ? 'Placing…' : 'Place Order'}
							</button>
						</div>
					</div>
				</form>

				<div>
					<div className="glass p-6">
						<div className="text-lg font-semibold">Order summary</div>
						<div className="mt-4 space-y-3">
							{items.length === 0 ? (
									<div className="text-sm text-white/75">No items in cart.</div>
							) : (
								items.map((i) => (
									<div key={i.productId} className="flex justify-between gap-3">
										<div className="text-sm">
											<div className="font-semibold">{i.title}</div>
											<div className="text-xs text-blue-200/80 sm:text-white/60">Qty: {i.quantity}</div>
										</div>
										<div className="text-sm font-semibold">
											{formatPrice(i.price * i.quantity)}
										</div>
									</div>
								))
							)}
						</div>

						<div className="mt-4 h-px bg-white/15" />
						<div className="mt-4 flex items-center justify-between">
							<div className="text-sm text-white/75">Total</div>
							<div className="text-lg font-bold">{formatPrice(subtotal)}</div>
						</div>
					</div>
				</div>
				</motion.div>
			</div>
		</MotionPage>
	)
}

