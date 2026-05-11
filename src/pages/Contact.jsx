import { motion } from 'framer-motion'
import { Clock, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import FAQAccordion from '../components/ui/FAQAccordion'
import { GYM } from '../constants'
import { faqs } from '../data/faq'
import { useUI } from '../hooks/useUI'

export default function Contact() {
  const { openTrial } = useUI()
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <SEO
        title="Contact & Location"
        description="Contact Ground Zero Gym Panjabari, Guwahati — phone, address, hours, and WhatsApp."
        path="/contact"
      />
      <section className="border-b border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Contact"
            title="Let’s get you on the schedule"
            subtitle="Call, WhatsApp, or drop your details — we respond fast because momentum hates waiting."
          />
          <div className="grid gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 rounded-3xl border border-white/10 bg-gz-charcoal/60 p-8"
            >
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gz-green" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Phone</p>
                  <a href={`tel:${GYM.phoneTel}`} className="text-lg font-medium text-white hover:text-gz-green">
                    {GYM.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gz-green" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Address</p>
                  <p className="text-neutral-200">{GYM.addressLine}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gz-green" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Hours</p>
                  <ul className="mt-2 space-y-2 text-neutral-300">
                    {GYM.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-6 text-sm">
                        <span>{h.days}</span>
                        <span className="text-neutral-400">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href={GYM.whatsapp}>WhatsApp</Button>
                <Button variant="outline" onClick={openTrial}>
                  Free trial
                </Button>
              </div>
              <div className="flex gap-3 border-t border-white/10 pt-6">
                <a
                  href={GYM.social.instagram}
                  className="text-sm text-neutral-400 hover:text-gz-green"
                >
                  Instagram
                </a>
                <a href={GYM.social.facebook} className="text-sm text-neutral-400 hover:text-gz-green">
                  Facebook
                </a>
                <a href={GYM.social.youtube} className="text-sm text-neutral-400 hover:text-gz-green">
                  YouTube
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-gz-black/40 p-8"
            >
              {sent ? (
                <p className="py-12 text-center text-lg text-gz-green">
                  Message received. We&apos;ll contact you shortly.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm text-neutral-400">
                      Name
                      <input
                        required
                        className="mt-1 w-full rounded-xl border border-white/10 bg-gz-charcoal px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                      />
                    </label>
                    <label className="text-sm text-neutral-400">
                      Phone
                      <input
                        required
                        type="tel"
                        className="mt-1 w-full rounded-xl border border-white/10 bg-gz-charcoal px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                      />
                    </label>
                  </div>
                  <label className="text-sm text-neutral-400">
                    Email
                    <input
                      type="email"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-gz-charcoal px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                    />
                  </label>
                  <label className="text-sm text-neutral-400">
                    Message
                    <textarea
                      required
                      rows={4}
                      className="mt-1 w-full resize-none rounded-xl border border-white/10 bg-gz-charcoal px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                    />
                  </label>
                  <Button type="submit" className="w-full" size="lg">
                    Send message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <iframe
              title="Ground Zero Gym map"
              src={GYM.mapsEmbedUrl}
              className="h-80 w-full sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-16">
            <SectionTitle eyebrow="FAQ" title="Quick answers" align="left" />
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  )
}
