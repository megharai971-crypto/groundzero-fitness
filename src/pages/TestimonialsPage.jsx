import { motion } from 'framer-motion'
import { Play, Star } from 'lucide-react'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import TestimonialsSlider from '../components/ui/TestimonialsSlider'
import { transformations, testimonials } from '../data/testimonials'
import { useUI } from '../hooks/useUI'
import Button from '../components/ui/Button'

export default function TestimonialsPage() {
  const { openMembership } = useUI()

  return (
    <>
      <SEO
        title="Success Stories"
        description="Member reviews, transformations, and testimonials from Ground Zero Gym Panjabari, Guwahati."
        path="/testimonials"
      />
      <section className="border-b border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Social proof"
            title="Results echo louder than marketing"
            subtitle="Read the stories — then become the next headline."
          />
          <TestimonialsSlider items={testimonials} autoMs={6500} />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Transformations" title="Before / after spotlight" align="left" />
          <div className="grid gap-8 lg:grid-cols-3">
            {transformations.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal/60"
              >
                <div className="grid grid-cols-2 gap-px bg-white/10">
                  <div className="relative aspect-square">
                    <img src={t.before} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      Before
                    </span>
                  </div>
                  <div className="relative aspect-square">
                    <img src={t.after} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute left-2 top-2 rounded bg-gz-green px-2 py-0.5 text-[10px] font-bold uppercase text-gz-black">
                      After
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-display text-2xl text-white">{t.title}</p>
                  <p className="mt-2 text-sm text-neutral-400">{t.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-gz-charcoal/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Video stories"
            title="Hear it straight from the floor"
            subtitle="Placeholder slots for your future member documentary clips — drop in real MP4s when ready."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-gz-black to-gz-charcoal"
              >
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80')] bg-cover bg-center opacity-40" />
                <button
                  type="button"
                  className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gz-green text-gz-black shadow-glow"
                  aria-label={`Play testimonial video ${n}`}
                >
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </button>
                <span className="absolute bottom-3 left-3 z-10 rounded bg-black/60 px-2 py-1 text-xs text-white">
                  Member story #{n} — video coming soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Wall of love" title="More reviews" align="left" />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.05 }}
                className="glass rounded-2xl border border-white/10 p-6"
              >
                <div className="flex gap-1 text-gz-green">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <p className="mt-4 text-neutral-200">“{t.quote}”</p>
                <footer className="mt-4 flex items-center gap-3">
                  <img src={t.image} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
                  <div>
                    <cite className="not-italic font-semibold text-white">{t.name}</cite>
                    <p className="text-xs text-neutral-500">{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" onClick={openMembership}>
              Start your transformation
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
