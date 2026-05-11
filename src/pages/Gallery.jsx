import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useMemo, useState } from 'react'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import { galleryCategories, galleryImages } from '../data/galleryImages'

export default function Gallery() {
  const [cat, setCat] = useState('all')
  const [active, setActive] = useState(null)

  const filtered = useMemo(
    () => (cat === 'all' ? galleryImages : galleryImages.filter((g) => g.category === cat)),
    [cat],
  )

  return (
    <>
      <SEO
        title="Gallery"
        description="Photos of Ground Zero Gym Panjabari — training floor, equipment, sessions, and transformations."
        path="/gallery"
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Gallery"
            title="Steel, sweat, and electric focus"
            subtitle="Browse the energy before you step on the floor — filter by vibe."
          />
          <div className="mb-10 flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  cat === c.id
                    ? 'bg-gz-green text-gz-black'
                    : 'border border-white/10 bg-white/5 text-neutral-300 hover:border-gz-green/50'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
            {filtered.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActive(g)}
                className="mb-3 w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 outline-none ring-gz-green/0 transition hover:ring-2 hover:ring-gz-green/50 focus-visible:ring-2 focus-visible:ring-gz-green sm:mb-4"
              >
                <img src={g.src} alt={g.alt} className="w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default"
              aria-label="Close gallery"
              onClick={() => setActive(null)}
            />
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative z-10 max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-gz-charcoal shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <img src={active.src} alt={active.alt} className="max-h-[80vh] w-full object-contain" />
              <div className="flex items-center justify-between gap-4 border-t border-white/10 p-4">
                <p className="text-sm text-neutral-300">{active.alt}</p>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="rounded-full border border-white/10 p-2 text-white hover:border-gz-green"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
