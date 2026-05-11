import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { GYM } from '../../constants'
import { useUI } from '../../hooks/useUI'
import Button from '../ui/Button'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/membership', label: 'Membership' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Stories' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-gz-green' : 'text-neutral-300 hover:text-white'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { openMembership, openTrial } = useUI()

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-gz-black/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-gz-green to-emerald-600 font-display text-xl text-gz-black">
            GZ
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-xl tracking-wide text-white">{GYM.name}</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-gz-green">{GYM.tagline}</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="md" onClick={openTrial}>
            Free trial
          </Button>
          <Button size="md" onClick={openMembership}>
            Join now
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5 bg-gz-black lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-3 text-base ${isActive ? 'bg-white/10 text-gz-green' : 'text-neutral-200'}`
                  }
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
                <Button size="md" className="w-full" onClick={() => { openTrial(); setOpen(false) }}>
                  Free trial
                </Button>
                <Button size="md" variant="outline" className="w-full" onClick={() => { openMembership(); setOpen(false) }}>
                  Join now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
