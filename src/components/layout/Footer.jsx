import { MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GYM } from '../../constants'

const footerLinks = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/membership', label: 'Membership' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Stories' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gz-charcoal">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl tracking-wide text-white">{GYM.name}</p>
            <p className="mt-2 text-sm text-neutral-400">{GYM.fullName}</p>
            <p className="mt-4 text-sm text-neutral-500">
              Strength. Discipline. Transformation. Train where Guwahati&apos;s serious lifters call home.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gz-green">Explore</p>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gz-green">Visit</p>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gz-green" aria-hidden />
                <span>{GYM.addressLine}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gz-green" aria-hidden />
                <a href={`tel:${GYM.phoneTel}`} className="hover:text-white">
                  {GYM.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gz-green">Hours</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-400">
              {GYM.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 border-b border-white/5 py-2">
                  <span>{h.days}</span>
                  <span className="text-neutral-300">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href={GYM.social.instagram}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300 hover:border-gz-green hover:text-gz-green"
              >
                Instagram
              </a>
              <a
                href={GYM.social.facebook}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300 hover:border-gz-green hover:text-gz-green"
              >
                Facebook
              </a>
              <a
                href={GYM.social.youtube}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300 hover:border-gz-green hover:text-gz-green"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {GYM.fullName}. All rights reserved.</p>
          <a href={GYM.whatsapp} className="hover:text-gz-green">
            WhatsApp us →
          </a>
        </div>
      </div>
    </footer>
  )
}
