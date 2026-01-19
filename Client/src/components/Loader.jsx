import { motion } from 'framer-motion'

export default function Loader({ label = 'Loading…' }) {
	return (
		<div className="flex items-center justify-center py-10">
			<div className="glass flex items-center gap-3 px-5 py-3">
				<motion.div
						className="h-5 w-5 rounded-full border-2 border-white/25 border-t-white"
					animate={{ rotate: 360 }}
					transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
				/>
					<div className="text-sm text-white/80">{label}</div>
			</div>
		</div>
	)
}

