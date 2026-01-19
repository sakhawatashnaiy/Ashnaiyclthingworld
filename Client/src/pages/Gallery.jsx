import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'
import { childBoysImages, childGirlsImages } from '../data/galleryChildCollection'

const CollectionGrid = ({ title, items, maxItems = 20 }) => {
  const shownItems = items.slice(0, maxItems)

  return (
    <section className="glass p-4 sm:p-5">
      <div>
        <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
	  <p className="mt-1 text-sm text-white">3 per row • {shownItems.length} images</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {shownItems.map((img) => (
          <div key={img.id} className="glass overflow-hidden">
            <div className="aspect-square w-full">
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const Gallery = () => {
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
              Gallery
            </h1>
            <p className="mt-3 text-sm text-white sm:text-base">
              Child Collection (Boys & Girls)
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
          <div className="space-y-8">
            <CollectionGrid title="Boys Collection" items={childBoysImages} />
            <CollectionGrid title="Girls Collection" items={childGirlsImages} />
          </div>
        </motion.section>
      </div>
    </MotionPage>
  )
};

export default Gallery
