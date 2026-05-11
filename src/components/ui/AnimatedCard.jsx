import { motion } from 'framer-motion'

export default function AnimatedCard({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`glass noise-bg rounded-2xl p-6 shadow-card ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
