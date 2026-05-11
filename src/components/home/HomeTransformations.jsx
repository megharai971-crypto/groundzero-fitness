import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { transformations } from '../../data/testimonials'
import SectionTitle from '../ui/SectionTitle'

export default function HomeTransformations() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-gz-green/5 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Proof over promises"
          title="Transformations that speak louder"
          subtitle="Real members. Real structure. Real consistency — the boring stuff that builds extraordinary bodies."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {transformations.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal/60"
            >
              <div className="grid grid-cols-2 gap-px bg-white/10">
                <div className="relative aspect-square">
                  <img src={t.before} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Before
                  </span>
                </div>
                <div className="relative aspect-square">
                  <img src={t.after} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <span className="absolute left-2 top-2 rounded bg-gz-green px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gz-black">
                    After
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="font-display text-xl text-white">{t.title}</p>
                <p className="mt-2 text-sm text-neutral-400">{t.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-neutral-500">
          Individual results vary. See more stories on the{' '}
          <Link to="/testimonials" className="text-gz-green hover:text-white">
            testimonials page
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
