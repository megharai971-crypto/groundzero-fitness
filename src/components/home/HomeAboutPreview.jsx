import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionTitle from '../ui/SectionTitle'

const IMG =
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80'

export default function HomeAboutPreview() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-gz-charcoal/40 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="The Ground Zero standard"
          title="Built for lifters who refuse average"
          subtitle="From Panjabari to podium mindset — we combine elite equipment, obsessive coaching detail, and a tribe that shows up when it’s heavy."
        />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-white/10"
          >
            <img src={IMG} alt="Ground Zero gym interior" className="h-full max-h-[480px] w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-gz-black/90 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-sm text-neutral-300">
              Hygiene protocols, air flow, and floor zoning designed for serious training — not selfie corners.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              'Premium barbells, calibrated plates, and competition-grade platforms.',
              'Coaches who coach — not cheerleaders with clipboards.',
              'Programming that respects Assam heat, work stress, and real life.',
            ].map((t) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gz-green shadow-[0_0_12px_rgba(0,255,157,0.8)]" />
                <p className="text-neutral-300">{t}</p>
              </div>
            ))}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gz-green hover:text-white"
            >
              Our story & mission
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
