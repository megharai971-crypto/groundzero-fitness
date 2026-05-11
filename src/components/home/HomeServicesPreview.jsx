import { motion } from 'framer-motion'
import { services, homeServiceIds } from '../../data/services'
import SectionTitle from '../ui/SectionTitle'
import AnimatedCard from '../ui/AnimatedCard'
import Button from '../ui/Button'

export default function HomeServicesPreview() {
  const list = services.filter((s) => homeServiceIds.includes(s.id))

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Training systems"
          title="Programs engineered for results"
          subtitle="Whether you’re chasing a PR or your first push-up, we meet you with structure — not chaos."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {list.map((s, i) => {
            const Icon = s.icon
            return (
              <AnimatedCard key={s.id} delay={i * 0.06} className="group">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gz-green/10 text-gz-green ring-1 ring-gz-green/30">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <motion.span
                    className="text-xs font-semibold uppercase tracking-widest text-neutral-500 group-hover:text-gz-green"
                    whileHover={{ x: 4 }}
                  >
                    0{i + 1}
                  </motion.span>
                </div>
                <h3 className="mt-5 font-display text-2xl text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{s.description}</p>
              </AnimatedCard>
            )
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <Button to="/services" size="lg" variant="outline">
            View all services
          </Button>
        </div>
      </div>
    </section>
  )
}
