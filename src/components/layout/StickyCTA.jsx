import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { GYM } from '../../constants'
import { useUI } from '../../hooks/useUI'
import Button from '../ui/Button'

export default function StickyCTA() {
  const { openMembership, openTrial } = useUI()

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 22 }}
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-gz-black/90 px-4 py-3 backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <a
          href={`tel:${GYM.phoneTel}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-gz-green"
          aria-label="Call gym"
        >
          <Phone className="h-5 w-5" />
        </a>
        <Button size="md" className="flex-1" onClick={openTrial}>
          Free trial
        </Button>
        <Button size="md" variant="outline" className="flex-1" onClick={openMembership}>
          Join now
        </Button>
      </div>
    </motion.div>
  )
}
