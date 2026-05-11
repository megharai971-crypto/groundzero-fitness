import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from './Button'

export default function CTABanner({
  title,
  subtitle,
  primaryLabel = 'Join Now',
  secondaryLabel,
  onPrimary,
  primaryTo,
  secondaryTo,
  onSecondary,
}) {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gz-green/15 via-transparent to-transparent" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-gz-green/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8 md:p-12"
        >
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-gz-green to-gz-green-dim" />
          <div className="relative grid gap-8 md:grid-cols-[1.2fr_auto] md:items-center">
            <div>
              <h3 className="font-display text-3xl tracking-wide text-white md:text-4xl">{title}</h3>
              {subtitle && (
                <p className="mt-3 max-w-xl text-neutral-400 md:text-lg">{subtitle}</p>
              )}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button size="lg" onClick={onPrimary} to={primaryTo}>
                {primaryLabel}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Button>
              {secondaryLabel && (
                <Button variant="outline" size="lg" onClick={onSecondary} to={secondaryTo}>
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
