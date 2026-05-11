import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { trainers } from '../../data/trainers'
import SectionTitle from '../ui/SectionTitle'

export default function HomeTrainersPreview() {
  const slice = trainers.slice(0, 3)

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Coaching team"
          title="Leaders who lift the room"
          subtitle="Certified, experienced, and allergic to excuses — meet the coaches engineering your next chapter."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {slice.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal/50"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gz-black via-gz-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-display text-2xl text-white">{t.name}</p>
                  <p className="text-xs uppercase tracking-widest text-gz-green">{t.role}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-neutral-400">{t.specialty}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/trainers"
            className="text-sm font-semibold text-gz-green hover:text-white"
          >
            Meet the full team →
          </Link>
        </div>
      </div>
    </section>
  )
}
