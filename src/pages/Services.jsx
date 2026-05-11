import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import { services } from '../data/services'
import { useUI } from '../hooks/useUI'

export default function Services() {
  const { openMembership } = useUI()

  return (
    <>
      <SEO
        title="Training Services"
        description="Strength training, powerlifting, CrossFit-style classes, fat loss, personal training, and more at Ground Zero Guwahati."
        path="/services"
      />
      <section className="border-b border-white/10 bg-gradient-to-b from-gz-charcoal/80 to-gz-black py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Services"
            title="Training systems for every ambition"
            subtitle="Pick your lane — we’ll build the roadmap, intensity, and accountability around your life in Guwahati."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.article
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 2) * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal/40 p-8 transition hover:border-gz-green/40"
                >
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gz-green/10 blur-3xl transition group-hover:bg-gz-green/20" />
                  <div className="relative flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gz-green/10 text-gz-green ring-1 ring-gz-green/30">
                      <Icon className="h-7 w-7" aria-hidden />
                    </div>
                    <div>
                      <h2 className="font-display text-3xl text-white">{s.title}</h2>
                      <p className="mt-3 text-neutral-400">{s.description}</p>
                      <ul className="mt-5 space-y-2">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex gap-2 text-sm text-neutral-300">
                            <span className="text-gz-green">▹</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <Button size="md" onClick={openMembership}>
                          Book this program
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
