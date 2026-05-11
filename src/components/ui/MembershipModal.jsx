import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { useUI } from '../../hooks/useUI'
import { GYM } from '../../constants'
import Button from './Button'

export default function MembershipModal() {
  const { membershipOpen, closeMembership } = useUI()
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      closeMembership()
    }, 1600)
  }

  return (
    <AnimatePresence>
      {membershipOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            aria-label="Close dialog"
            onClick={closeMembership}
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-gz-charcoal shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="membership-modal-title"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gz-green to-emerald-600" />
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gz-green">
                  Membership inquiry
                </p>
                <h2 id="membership-modal-title" className="mt-2 font-display text-3xl text-white">
                  Let’s build your plan
                </h2>
                <p className="mt-1 text-sm text-neutral-400">
                  Tell us your goals — our team at {GYM.name} Panjabari will reach out on{' '}
                  {GYM.phoneDisplay}.
                </p>
              </div>
              <button
                type="button"
                onClick={closeMembership}
                className="rounded-full border border-white/10 p-2 text-neutral-400 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {sent ? (
              <div className="p-10 text-center">
                <p className="text-lg font-medium text-gz-green">Request received.</p>
                <p className="mt-2 text-sm text-neutral-400">We’ll contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm text-neutral-400">
                    Full name
                    <input
                      required
                      name="name"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-gz-black/80 px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                    />
                  </label>
                  <label className="text-sm text-neutral-400">
                    Phone
                    <input
                      required
                      name="phone"
                      type="tel"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-gz-black/80 px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                    />
                  </label>
                </div>
                <label className="text-sm text-neutral-400">
                  Plan interest
                  <select
                    name="plan"
                    className="mt-1 w-full rounded-xl border border-white/10 bg-gz-black/80 px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                  >
                    <option>Monthly</option>
                    <option>Quarterly</option>
                    <option>Annual</option>
                    <option>Premium PT</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label className="text-sm text-neutral-400">
                  Goals (optional)
                  <textarea
                    name="message"
                    rows={3}
                    className="mt-1 w-full resize-none rounded-xl border border-white/10 bg-gz-black/80 px-3 py-2.5 text-white outline-none ring-gz-green/30 focus:ring-2"
                  />
                </label>
                <Button type="submit" size="lg" className="w-full">
                  Submit inquiry
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
