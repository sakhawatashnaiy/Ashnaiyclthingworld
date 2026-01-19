import { CheckCircle, Feather, Leaf, Scissors, ShoppingBag, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'

const aboutConfig = {
	title: 'About Ashnaiy Clothing World',
	subtitle: 'Crafting conscious clothing for the modern individual.',
	mission: {
		title: 'Our Mission',
		paragraphs: [
			'Ashnaiy Clothing World is a fashion brand that combines style, comfort, and quality in every piece. Our mission is to provide our customers with clothing that is not only modern and trendy but also comfortable, timeless, and affordable.',
			'The name “Ashnaiy” means “identity” — and that is exactly what we aim to bring to every piece we create. Each product reflects your individuality and personal style, making fashion not just about clothing, but about expressing who you are.',
			'At Ashnaiy, we believe fashion is more than just what you wear — it’s confidence, personality, and lifestyle. Every design is carefully curated to blend modern trends with timeless elegance, ensuring that our clothing empowers you to look and feel your best.',
			'Ashnaiy Clothing World is more than a brand — it’s an experience, a statement, and a reflection of your unique identity.',
		],
	},
	process: [
		{
			name: 'Design',
			icon: Feather,
			description: 'Every collection begins with thoughtful design, inspired by nature and minimalist aesthetics.',
		},
		{
			name: 'Sourcing',
			icon: Leaf,
			description: 'We carefully select sustainable materials, prioritizing organic, recycled, and natural fibers.',
		},
		{
			name: 'Crafting',
			icon: Scissors,
			description: 'Our skilled artisans bring the designs to life, employing traditional techniques with modern precision.',
		},
		{
			name: 'Finishing',
			icon: CheckCircle,
			description: 'Each piece undergoes a meticulous quality check to ensure it meets our high standards of excellence.',
		},
	],
	materials: [
		{ name: 'Organic Cotton', description: 'Soft, breathable, and grown without harmful pesticides.', icon: Leaf },
		{ name: 'Recycled Polyester', description: 'Giving new life to plastic waste for a smaller footprint.', icon: ShoppingBag },
		{ name: 'Linen', description: 'A durable, natural fiber that requires minimal water and energy to produce.', icon: Feather },
	],
	testimonial: {
		quote: 'The quality and feel of the fabric are unmatched. I love knowing my clothes are made with such care and respect for the environment.',
		author: 'Alex Johnson',
		location: 'Sustainable Fashion Advocate',
	},
}

export default function About() {
	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

	return (
		<MotionPage>
			<div className="space-y-14 py-10 sm:space-y-20 sm:py-14">

				{/* Philosophy Section */}
				<motion.section
					className="container-app"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.25 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
						<h2 className="text-3xl font-semibold text-white sm:text-4xl">
							{aboutConfig.mission.title}
						</h2>
						<div className="mt-5 space-y-4 text-base leading-relaxed text-white sm:text-lg">
							{aboutConfig.mission.paragraphs.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</div>
				</motion.section>

				{/* Process Timeline */}
				<motion.section
					className="container-app"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<h2 className="mb-12 text-center text-4xl font-bold text-white sm:text-5xl">
						Our Process
					</h2>
					<div className="relative mx-auto max-w-6xl">
						<div
							className="absolute left-6 top-0 h-full w-0.5 bg-white/15 sm:left-1/2 sm:-translate-x-1/2"
							aria-hidden="true"
						/>
						<div className="space-y-10 sm:space-y-12">
							{aboutConfig.process.map((step, index) => (
								<motion.div
									key={step.name}
									className="relative flex sm:items-center"
									initial={{ opacity: 0, y: 16 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.2 }}
									transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
								>
									<div
										className={`w-full pl-12 sm:flex sm:w-1/2 sm:items-center sm:justify-center sm:pl-0 ${
											index % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8'
										}`}
									>
										<div
											className={`w-full text-left ${
												index % 2 === 0 ? 'sm:text-right' : 'sm:text-left'
											}`}
										>
											<div className="glass-strong inline-flex h-12 w-12 items-center justify-center rounded-full">
												<step.icon className="h-6 w-6 text-white" />
											</div>
											<h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
												{step.name}
											</h3>
											<p className="mt-2 text-sm leading-relaxed text-white sm:text-base">
												{step.description}
											</p>
										</div>
									</div>
									<div className="absolute left-6 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white/60 bg-white/30 sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2" />
									<div className="hidden w-1/2 sm:block" />
								</motion.div>
							))}
						</div>
					</div>
				</motion.section>

				{/* Material Matters Section */}
				<motion.section
					className="container-app"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<h2 className="mb-12 text-center text-4xl font-bold text-white sm:text-5xl">
						Material Matters
					</h2>
					<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{aboutConfig.materials.map((material, idx) => (
							<motion.div
								key={material.name}
								className="glass p-8 text-center transition-all duration-300 hover:bg-white/40"
								initial={{ opacity: 0, y: 14 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{ duration: 0.5, delay: idx * 0.06, ease: 'easeOut' }}
							>
								<div className="glass-strong mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full">
									<material.icon className="h-8 w-8 text-white" />
								</div>
								<h3 className="mt-6 text-2xl font-semibold text-white">
									{material.name}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-white sm:text-base">{material.description}</p>
							</motion.div>
						))}
					</div>
				</motion.section>

				{/* Testimonial Section */}
				<motion.section
					className="container-app"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
						<div className="flex justify-center">
							{[...Array(5)].map((_, i) => (
								<Star key={i} className="h-5 w-5 fill-white/70 text-white/70" />
							))}
						</div>
						<blockquote className="mt-6 text-2xl italic leading-relaxed text-white sm:text-3xl">
							"{aboutConfig.testimonial.quote}"
						</blockquote>
						<footer className="mt-6">
							<p className="text-lg font-semibold text-white">
								{aboutConfig.testimonial.author}
							</p>
							<p className="text-sm text-white sm:text-base">
								{aboutConfig.testimonial.location}
							</p>
						</footer>
					</div>
				</motion.section>
			</div>
		</MotionPage>
	)
}
