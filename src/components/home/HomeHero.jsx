import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useUI } from '../../hooks/useUI'
import Button from '../ui/Button'

const POSTER =
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80'
const VIDEO =
  'https://videos.pexels.com/video-files/3195392/3195392-hd_1920_1080_25fps.mp4'

export default function HomeHero() {
  const { openMembership, openTrial } = useUI()

  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-50"
          autoPlay
          muted
          loop
          playsInline
          poster={POSTER}
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-gz-black/40 via-gz-black/80 to-gz-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,255,157,0.12),_transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-center px-4 pb-32 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gz-green backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gz-green" />
            Panjabari · Guwahati
          </p>
          <h1 className="font-display text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Transform Your Body at{' '}
            <span className="text-gradient-green">Guwahati&apos;s Elite Fitness</span> Destination
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
            Strength. Discipline. Transformation. Join Ground Zero Gym and train with professional
            coaches using world-class equipment.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="xl" onClick={openMembership}>
              Join now
            </Button>
            <Button size="xl" variant="outline" onClick={openTrial}>
              <Play className="h-5 w-5 fill-current" aria-hidden />
              Free trial
            </Button>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8 text-center sm:text-left">
            {[
              ['2.5K+', 'Sessions coached'],
              ['15+', 'Pro-grade racks'],
              ['24/7', 'Discipline mindset'],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-2xl text-white sm:text-3xl">{n}</p>
                <p className="text-xs text-neutral-500">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
