import { motion } from 'framer-motion'
import { GYM } from '../../constants'
import { useUI } from '../../hooks/useUI'
import Button from '../ui/Button'
import CTABanner from '../ui/CTABanner'

export default function HomeMapCTA() {
  const { openMembership, openTrial } = useUI()

  return (
    <>
      <CTABanner
        title="Your next PR starts with a single rep — today."
        subtitle="Book a tour of Ground Zero Panjabari. Feel the racks, meet the coaches, and leave with a plan."
        primaryLabel="Join now"
        onPrimary={openMembership}
        secondaryLabel="Free trial"
        onSecondary={openTrial}
      />
      <section className="pb-24 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal"
            >
              <iframe
                title="Ground Zero Gym location map"
                src={GYM.mapsEmbedUrl}
                className="h-72 w-full grayscale-[30%] sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gz-green">Visit us</p>
                <p className="mt-2 font-display text-2xl text-white">{GYM.addressLine}</p>
                <p className="mt-2 text-sm text-neutral-400">Call {GYM.phoneDisplay} before you head over — we’ll reserve your trial slot.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-gz-charcoal to-gz-black p-8 md:p-10"
            >
              <h3 className="font-display text-4xl text-white">Walk in strong. Walk out relentless.</h3>
              <p className="mt-4 text-neutral-400">
                Panjabari deserves a flagship training floor. Ground Zero is that floor — built for discipline, community, and transformation under one roof.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={GYM.whatsapp} size="lg">
                  WhatsApp us
                </Button>
                <Button to="/contact" variant="outline" size="lg">
                  Contact page
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
