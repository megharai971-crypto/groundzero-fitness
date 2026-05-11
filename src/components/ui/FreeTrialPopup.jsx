import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useEffect } from 'react'
import { useUI } from '../../hooks/useUI'
import { GYM } from '../../constants'
import Button from './Button'

const STORAGE_KEY = 'gz_trial_popup_v1'

export default function FreeTrialPopup() {
  const { trialOpen, closeTrial, openTrial } = useUI()

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY)
    if (seen) return
    const t = setTimeout(() => {
      openTrial()
    }, 9000)
    return () => clearTimeout(t)
  }, [openTrial])

  function dismiss(save = true) {
    if (save) localStorage.setItem(STORAGE_KEY, '1')
    closeTrial()
  }

  return (
    <AnimatePresence>
      {trialOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-4 sm:items-end sm:justify-end sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/50 sm:bg-transparent"
            aria-label="Dismiss overlay"
            onClick={() => dismiss(true)}
          />
          <motion.div
            initial={{ y: 48, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 48, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-gz-charcoal via-gz-black to-gz-charcoal p-6 shadow-2xl shadow-gz-green/10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trial-title"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gz-green/15 blur-3xl" />
            <button
              type="button"
              onClick={() => dismiss(true)}
              className="absolute right-3 top-3 rounded-full border border-white/10 p-1.5 text-neutral-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gz-green/30 bg-gz-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gz-green">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Limited slots
            </div>
            <h2 id="trial-title" className="font-display text-3xl tracking-wide text-white">
              Free trial on us
            </h2>
            <p className="mt-2 text-sm text-neutral-400">
              Experience {GYM.name} — coaching, community, and energy that hits different. WhatsApp us to lock your slot.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <Button href={GYM.whatsapp} variant="primary" size="md" className="w-full">
                WhatsApp {GYM.phoneDisplay}
              </Button>
              <Button variant="ghost" size="md" className="w-full" onClick={() => dismiss(true)}>
                Maybe later
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
