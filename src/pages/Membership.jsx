import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import SEO from '../components/seo/SEO'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import { useUI } from '../hooks/useUI'

const plans = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '₹1499',
    tag: 'Flexible',
    popular: false,
    features: {
      floor: true,
      classes: true,
      locker: true,
      assessment: false,
      ptDiscount: false,
      guest: false,
    },
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: '₹3999',
    tag: 'Best momentum',
    popular: true,
    features: {
      floor: true,
      classes: true,
      locker: true,
      assessment: true,
      ptDiscount: true,
      guest: false,
    },
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '₹11999',
    tag: 'Lowest cost / month',
    popular: false,
    features: {
      floor: true,
      classes: true,
      locker: true,
      assessment: true,
      ptDiscount: true,
      guest: true,
    },
  },
]

const premiumPt = {
  name: 'Premium Personal Training',
  price: '₹5999',
  period: '/ month',
  blurb: '12 coached sessions + bespoke program + weekly check-ins. Limited roster.',
}

const featureRows = [
  { key: 'floor', label: 'Full gym floor access' },
  { key: 'classes', label: 'Group conditioning access' },
  { key: 'locker', label: 'Locker & shower access' },
  { key: 'assessment', label: 'Quarterly performance review' },
  { key: 'ptDiscount', label: 'PT add-on discount' },
  { key: 'guest', label: 'Guest passes (2 / month)' },
]

function Cell({ ok }) {
  return ok ? (
    <Check className="mx-auto h-5 w-5 text-gz-green" aria-label="Included" />
  ) : (
    <X className="mx-auto h-5 w-5 text-neutral-600" aria-label="Not included" />
  )
}

export default function Membership() {
  const { openMembership } = useUI()

  return (
    <>
      <SEO
        title="Membership & Pricing"
        description="Monthly, quarterly, and annual memberships plus premium personal training at Ground Zero Panjabari, Guwahati."
        path="/membership"
      />
      <section className="border-b border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Membership"
            title="Choose your commitment. Earn your results."
            subtitle="No gimmicks — just clear tiers so you can scale intensity as your discipline compounds."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  p.popular
                    ? 'border-gz-green/60 bg-gradient-to-b from-gz-green/15 to-gz-charcoal shadow-glow'
                    : 'border-white/10 bg-gz-charcoal/60'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-gz-green px-3 py-1 text-xs font-bold uppercase tracking-wide text-gz-black">
                    Popular
                  </span>
                )}
                <p className="text-sm text-neutral-400">{p.tag}</p>
                <h2 className="mt-2 font-display text-4xl text-white">{p.name}</h2>
                <p className="mt-4 font-display text-5xl text-gz-green">{p.price}</p>
                <ul className="mt-8 flex-1 space-y-3 text-sm text-neutral-300">
                  {featureRows.map((row) => (
                    <li key={row.key} className="flex items-center gap-2">
                      <Cell ok={p.features[row.key]} />
                      {row.label}
                    </li>
                  ))}
                </ul>
                <Button className="mt-8 w-full" onClick={openMembership}>
                  Enquire for {p.name}
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 overflow-hidden rounded-3xl border border-gz-green/30 bg-gradient-to-r from-gz-green/10 via-gz-charcoal to-gz-black p-8 md:flex md:items-center md:justify-between md:gap-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gz-green">Elite tier</p>
              <h3 className="mt-2 font-display text-3xl text-white">{premiumPt.name}</h3>
              <p className="mt-2 max-w-xl text-sm text-neutral-400">{premiumPt.blurb}</p>
            </div>
            <div className="mt-6 flex shrink-0 flex-col items-start gap-3 md:mt-0 md:items-end">
              <p className="font-display text-4xl text-white">
                {premiumPt.price}
                <span className="text-lg text-neutral-500">{premiumPt.period}</span>
              </p>
              <Button onClick={openMembership}>Apply for PT roster</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Compare"
            title="Feature matrix — pick what fits"
            align="left"
          />
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="min-w-[640px] w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-gz-charcoal">
                  <th className="p-4 font-medium text-neutral-400">Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} className="p-4 font-display text-xl text-white">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureRows.map((row) => (
                  <tr key={row.key} className="border-b border-white/5">
                    <td className="p-4 text-neutral-300">{row.label}</td>
                    {plans.map((p) => (
                      <td key={p.id + row.key} className="p-4 text-center">
                        <Cell ok={p.features[row.key]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
