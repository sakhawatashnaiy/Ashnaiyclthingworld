import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'

const Services = () => {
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
          <div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our Services
            </h1>
            <p className="mt-3 text-sm text-white sm:text-base">
              Made-to-fit help for your wardrobe.
            </p>
          </div>
        </motion.section>

        <motion.section
          className="container-app"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Personal Styling</h2>
            <p className="mt-2 text-sm text-white">
              Our expert stylists provide personalized fashion advice to help you look your best for any occasion.
            </p>
          </div>
          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Custom Tailoring</h2>
            <p className="mt-2 text-sm text-white">
              We offer custom tailoring services to ensure your clothes fit you perfectly.
            </p>
          </div>
          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Wardrobe Consulting</h2>
            <p className="mt-2 text-sm text-white">
              Let us help you build a versatile and stylish wardrobe that reflects your personal taste.
            </p>
          </div>
        </div>
        </motion.section>
      </div>
    </MotionPage>
  )
};

export default Services
