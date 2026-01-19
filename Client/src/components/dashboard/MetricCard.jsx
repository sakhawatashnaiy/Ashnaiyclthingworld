import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function MetricCard({ title, value, delta, icon: Icon, accent = 'gold' }) {
	const isPositive = typeof delta === 'number' ? delta >= 0 : null
	return (
		<motion.div
			className="glass p-5 relative overflow-hidden"
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute -top-10 -right-10 h-32 w-32 rounded-full"
					 style={{
						background:
							accent === 'gold'
								? 'radial-gradient(closest-side, rgba(212,175,55,0.25), transparent)'
							: 'radial-gradient(closest-side, rgba(37,99,235,0.25), transparent)',
					}} />
			</div>
			<div className="flex items-center justify-between gap-3">
				<div>
					<div className="text-sm text-white/75">{title}</div>
					<div className="mt-1 text-3xl font-extrabold tracking-tight">
						<span className={accent === 'gold' ? 'gold-text' : ''}>{value}</span>
					</div>
				</div>
				{Icon ? (
					<div className="shrink-0 rounded-xl border border-white/20 p-3 bg-white/5">
						<Icon className={accent === 'gold' ? 'text-gold' : 'text-blue-300'} size={22} />
					</div>
				) : null}
			</div>
			{isPositive !== null ? (
				<div className="mt-3 flex items-center gap-2 text-xs">
					<div className={isPositive ? 'text-emerald-400' : 'text-red-400'}>
						{isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
					</div>
					<div className={isPositive ? 'text-emerald-300/80' : 'text-red-300/80'}>
						{isPositive ? '+' : ''}{typeof delta === 'number' ? delta.toFixed(1) : delta}% WoW
					</div>
				</div>
			) : null}
		</motion.div>
	)
}
