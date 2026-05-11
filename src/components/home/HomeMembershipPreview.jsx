import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUI } from '../../hooks/useUI'
import SectionTitle from '../ui/SectionTitle'
import Button from '../ui/Button'

const plans = [
  {
    name: 'Monthly',
    price: '₹1499',
    period: '/month',
    perks: ['Full floor access', 'Locker usage', 'Goal consult'],
  },
  {
    name: 'Quarterly',
    price: '₹3999',
    period: '/3 months',
    perks: ['Save vs monthly', 'Program tweaks', 'Priority class spots'],
    popular: true,
  },
  {
    name: 'Annual',
    price: '₹11999',
    period: '/year',
    perks: ['Lowest effective rate', '2 guest passes / month', 'Transformation check-ins'],
  },
]

export default function HomeMembershipPreview() {
  const { openMembership } = useUI()

  return (
    <section className="relative py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,157,0.08),transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Membership"
          title="Invest like your body is the asset"
          subtitle="Transparent pricing. No hidden annual fees. Upgrade when you’re ready to go all-in."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-3xl border p-8 ${
                p.popular
                  ? 'border-gz-green/50 bg-gradient-to-b from-gz-green/10 to-gz-charcoal shadow-glow'
                  : 'border-white/10 bg-gz-charcoal/60'
              }`}
            >
              {p.popular && (
                <span className="absolute right-4 top-4 rounded-full bg-gz-green px-3 py-1 text-xs font-bold uppercase tracking-wide text-gz-black">
                  Popular
                </span>
              )}
              <p className="text-sm font-medium text-neutral-400">{p.name}</p>
              <p className="mt-3 font-display text-5xl text-white">
                {p.price}
                <span className="text-lg text-neutral-500">{p.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {p.perks.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-neutral-300">
                    <Check className="h-4 w-4 shrink-0 text-gz-green" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <Button className="mt-8 w-full" onClick={openMembership}>
                Enquire now
              </Button>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/membership" className="text-sm text-gz-green hover:text-white">
            Compare all plans & PT options →
          </Link>
        </div>
      </div>
    </section>
  )
}
