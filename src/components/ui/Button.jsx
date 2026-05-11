import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-gz-green text-gz-black font-semibold shadow-glow hover:bg-white hover:shadow-[0_0_40px_-8px_rgba(0,255,157,0.5)]',
  outline:
    'border border-white/20 bg-transparent text-white hover:border-gz-green hover:text-gz-green',
  ghost: 'bg-white/5 text-white hover:bg-white/10 border border-white/10',
  dark: 'bg-neutral-900 text-white border border-white/10 hover:border-gz-green/50',
}

const sizes = {
  md: 'px-6 py-3 text-sm tracking-wide',
  lg: 'px-8 py-4 text-base tracking-wide',
  xl: 'px-10 py-5 text-lg font-semibold tracking-wide',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  to,
  type = 'button',
  onClick,
  ...rest
}) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gz-green ${variants[variant]} ${sizes[size]} ${className}`

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 22 },
  }

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={base} {...rest}>
          {children}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={base} target="_blank" rel="noreferrer" {...rest}>
          {children}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} className={base} {...motionProps} {...rest}>
      {children}
    </motion.button>
  )
}
