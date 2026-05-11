import { motion } from 'framer-motion'
import { Camera, Share2, Video } from 'lucide-react'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import { trainers } from '../data/trainers'

function SocialLinks({ social }) {
  return (
    <div className="mt-4 flex gap-2">
      {social.instagram && (
        <a
          href={social.instagram}
          className="rounded-full border border-white/10 p-2 text-neutral-400 hover:border-gz-green hover:text-gz-green"
          aria-label="Instagram"
        >
          <Camera className="h-4 w-4" />
        </a>
      )}
      {social.facebook && (
        <a
          href={social.facebook}
          className="rounded-full border border-white/10 p-2 text-neutral-400 hover:border-gz-green hover:text-gz-green"
          aria-label="Facebook"
        >
          <Share2 className="h-4 w-4" />
        </a>
      )}
      {social.youtube && (
        <a
          href={social.youtube}
          className="rounded-full border border-white/10 p-2 text-neutral-400 hover:border-gz-green hover:text-gz-green"
          aria-label="YouTube"
        >
          <Video className="h-4 w-4" />
        </a>
      )}
    </div>
  )
}

export default function Trainers() {
  return (
    <>
      <SEO
        title="Trainers & Coaches"
        description="Meet the certified coaching team at Ground Zero Gym Panjabari, Guwahati."
        path="/trainers"
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Coaches"
            title="Experts who live the standard they coach"
            subtitle="Decades of combined experience — from fat loss to competition platforms — under one roof."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {trainers.map((t, i) => (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal/50 transition hover:border-gz-green/40"
              >
                <div className="grid md:grid-cols-[280px_1fr]">
                  <div className="relative aspect-[4/5] md:aspect-auto md:min-h-full">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gz-black/80 via-transparent to-transparent md:bg-gradient-to-r" />
                  </div>
                  <div className="flex flex-col p-6 md:p-8">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gz-green">{t.role}</p>
                    <h2 className="mt-2 font-display text-4xl text-white">{t.name}</h2>
                    <p className="mt-1 text-sm text-neutral-500">{t.experience} on the floor</p>
                    <p className="mt-4 text-neutral-300">{t.specialty}</p>
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        Certifications
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {t.certs.map((c) => (
                          <li
                            key={c}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200"
                          >
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <SocialLinks social={t.social} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
