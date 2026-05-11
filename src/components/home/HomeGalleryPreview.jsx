import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { galleryImages } from '../../data/galleryImages'
import SectionTitle from '../ui/SectionTitle'

export default function HomeGalleryPreview() {
  const imgs = galleryImages.slice(0, 5)

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Inside the gym"
          title="Atmosphere you have to feel"
          subtitle="Steel, sweat, and neon discipline — preview the energy before you walk through the door."
        />
        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4">
          {imgs.map((g, i) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 sm:mb-4"
            >
              <img src={g.src} alt={g.alt} className="w-full object-cover" loading="lazy" />
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/gallery"
            className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:border-gz-green hover:text-gz-green"
          >
            Open full gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
