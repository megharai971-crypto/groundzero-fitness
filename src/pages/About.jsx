import { motion } from 'framer-motion'
import { Droplets, Sparkles, Wind } from 'lucide-react'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import CTABanner from '../components/ui/CTABanner'
import { useUI } from '../hooks/useUI'

const equipment = [
  'Competition power racks & deadlift platforms',
  'Olympic barbells, bumper plates, calibrated steel',
  'Cardio arsenal — rowers, assault bikes, ski ergs',
  'Functional turf, sleds, farmer handles, kettlebells',
  'Dumbbells up to serious weight — no toy pairs',
]

export default function About() {
  const { openMembership, openTrial } = useUI()

  return (
    <>
      <SEO
        title="About Us"
        description="Our story, mission, and world-class training floor at Ground Zero Panjabari, Guwahati."
        path="/about"
      />
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1600&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gz-black via-gz-black/90 to-gz-black" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gz-green">Our story</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl text-white md:text-7xl">
            Born in Guwahati. Built for relentless standards.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-400">
            Ground Zero started as a frustration with crowded, directionless gyms. We wanted a Panjabari
            destination where coaching, culture, and equipment finally match the ambition of Assam&apos;s
            hardest workers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl text-white">Mission</h2>
            <p className="mt-4 text-neutral-400">
              To democratise elite coaching — making structured, high-accountability training accessible to
              anyone willing to show up with discipline.
            </p>
            <h2 className="mt-10 font-display text-4xl text-white">Vision</h2>
            <p className="mt-4 text-neutral-400">
              To anchor North-East India&apos;s fitness culture with a flagship facility known for results,
              integrity, and community that elevates everyone in the room.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl border border-white/10 p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-gz-green">Community-first</p>
            <p className="mt-4 text-neutral-300">
              We don&apos;t do cliques or ego trips. Spotters appear without asking. New members get guided
              onboarding. PRs get celebrated — then it&apos;s back to work. That&apos;s the Ground Zero
              environment.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-gz-charcoal/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="By the numbers"
            title="Momentum you can measure"
            align="left"
          />
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { n: 1800, suffix: '+', label: 'Members coached' },
              { n: 8, suffix: '+', label: 'Years of combined floor leadership' },
              { n: 12, suffix: '+', label: 'Certified trainers on roster' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-gz-black/60 p-8">
                <p className="font-display text-5xl text-gz-green">
                  <AnimatedCounter value={s.n} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-neutral-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Facilities & hygiene"
          title="Modern floor. Obsessive upkeep."
          subtitle="Training hard shouldn’t mean training dirty. We treat sanitation and airflow as part of performance."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: 'Sanitised surfaces',
              body: 'High-touch zones cleaned on rotation. Members wipe down equipment — coaches inspect.',
            },
            {
              icon: Wind,
              title: 'Ventilation first',
              body: 'Industrial fans and floor layout that keeps air moving — critical for Assam humidity.',
            },
            {
              icon: Droplets,
              title: 'Recovery-friendly',
              body: 'Filtered water stations, stretching zones, and cool-down protocols baked into culture.',
            },
          ].map((x) => {
            const Icon = x.icon
            return (
              <div key={x.title} className="glass rounded-2xl border border-white/10 p-6">
                <Icon className="h-8 w-8 text-gz-green" />
                <h3 className="mt-4 font-display text-2xl text-white">{x.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{x.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Equipment" title="The tools your goals deserve" align="left" />
        <div className="grid gap-6 lg:grid-cols-2">
          <ul className="space-y-3">
            {equipment.map((e) => (
              <li key={e} className="flex gap-3 text-neutral-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gz-green" />
                {e}
              </li>
            ))}
          </ul>
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&q=80"
              alt="Gym equipment"
              className="h-full max-h-[400px] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to train where standards are non-negotiable?"
        subtitle="Tour the floor, meet the coaches, and feel the difference in one session."
        onPrimary={openMembership}
        onSecondary={openTrial}
        secondaryLabel="Free trial"
      />
    </>
  )
}
