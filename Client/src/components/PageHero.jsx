import { motion } from 'framer-motion'

const DEFAULT_IMAGE =
	'https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=2400'

export default function PageHero({
	kicker = 'ASHNAIY 2026',
	title,
	subtitle,
	imageSrc = DEFAULT_IMAGE,
	children,
	className = '',
}) {
	const showKicker = Boolean(kicker)

	return (
		<section
			className={`relative overflow-hidden rounded-3xl border border-white/15 ${className}`}
		>
			<img
				src={imageSrc}
				alt=""
				className="absolute inset-0 h-full w-full object-cover scale-105 blur-[2px] brightness-90"
				loading="lazy"
				aria-hidden="true"
			/>
			<div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-amber-400/10 to-red-700/80 opacity-90" />
			<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

			<div className="relative z-10">
				<div className="p-6 sm:p-10">
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, ease: 'easeOut' }}
						className="max-w-3xl"
					>
						{showKicker ? (
							<div className="text-xs font-bold tracking-widest text-blue-200/80 drop-shadow-lg uppercase sm:text-amber-300">
								{kicker}
							</div>
						) : null}
						<h1
							className={`${showKicker ? 'mt-3' : 'mt-0'} text-3xl font-extrabold leading-tight text-white drop-shadow-2xl sm:text-5xl`}
						>
							{title}
						</h1>
						{subtitle ? (
							<p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 drop-shadow-lg sm:text-lg">
								{subtitle}
							</p>
						) : null}

						{children ? (
							<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
								{children}
							</div>
						) : null}
					</motion.div>
				</div>
			</div>
		</section>
	)
}
