
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter } from 'lucide-react'

export default function Footer() {
	return (
		<footer className="mt-20 border-t-0 bg-gradient-to-br from-blue-900/80 via-amber-400/10 to-red-700/80 backdrop-blur-2xl">
			<div className="container-app py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
				<motion.div
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: '-40px' }}
					transition={{ duration: 0.7, ease: 'easeOut' }}
					className="glass-strong flex flex-col gap-3 p-7 md:flex-row md:items-center md:gap-8 shadow-xl"
				>
					<div>
						<div className="text-lg font-extrabold tracking-widest text-white drop-shadow-lg">Ashnaiy Clothing World</div>
						<div className="mt-1 text-xs font-semibold text-amber-300 drop-shadow">Premium essentials • Minimal UI • Smooth motion</div>
					</div>
					<div className="flex flex-wrap gap-3 mt-3 md:mt-0">
						<Link to="/" className="btn-ghost">Home</Link>
						<Link to="/shop" className="btn-ghost">Shop</Link>
						<Link to="/cart" className="btn-ghost">Cart</Link>
					</div>
					<div className="flex gap-4 mt-3 md:mt-0">
						<a href="#" className="text-white/80 hover:text-amber-300 transition-colors"><Instagram className="h-6 w-6" /></a>
						<a href="#" className="text-white/80 hover:text-amber-300 transition-colors"><Facebook className="h-6 w-6" /></a>
						<a href="#" className="text-white/80 hover:text-amber-300 transition-colors"><Twitter className="h-6 w-6" /></a>
					</div>
				</motion.div>
				<div className="text-center text-xs font-semibold text-white/70 mt-6 md:mt-0">
					© {new Date().getFullYear()} Ashnaiy Clothing World. All rights reserved.
				</div>
			</div>
		</footer>
	)
}

