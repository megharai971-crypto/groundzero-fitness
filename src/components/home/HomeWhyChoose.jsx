import { Cpu, Flame, Shield, Trophy } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionTitle from '../ui/SectionTitle'

const items = [
  {
    icon: Trophy,
    title: 'Results architecture',
    body: 'Periodised training blocks — not random workouts — so every week compounds.',
  },
  {
    icon: Shield,
    title: 'Safety meets intensity',
    body: 'Spotting standards, warm-up culture, and equipment maintained like we compete.',
  },
  {
    icon: Flame,
    title: 'Energy you can’t fake',
    body: 'Music loud, standards higher. A room full of people who actually want to be here.',
  },
  {
    icon: Cpu,
    title: 'Tech-enabled tracking',
    body: 'Benchmark lifts, conditioning scores, and check-ins so progress isn’t a guess.',
  },
]

export default function HomeWhyChoose() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why Ground Zero"
          title="Not another generic gym floor"
          subtitle="We built Panjabari’s premium training floor for athletes, entrepreneurs, students, and parents who demand structure."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl border border-white/10 p-6"
              >
                <Icon className="h-8 w-8 text-gz-green" aria-hidden />
                <h3 className="mt-4 font-display text-2xl text-white">{it.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{it.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
