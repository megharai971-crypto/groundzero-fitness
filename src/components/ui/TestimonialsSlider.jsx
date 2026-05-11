import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function TestimonialsSlider({ items, autoMs = 7000 }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, autoMs)
    return () => clearInterval(id)
  }, [items.length, autoMs])

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)
  const next = () => setIndex((i) => (i + 1) % items.length)

  const item = items[index]

  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="absolute -left-2 top-8 text-gz-green/20 md:-left-6">
        <Quote className="h-16 w-16 md:h-24 md:w-24" aria-hidden />
      </div>
      <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="relative z-10"
          >
            <div className="mb-6 flex gap-1 text-gz-green">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" aria-hidden />
              ))}
            </div>
            <p className="text-lg leading-relaxed text-neutral-100 md:text-2xl md:leading-snug">
              “{item.quote}”
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={item.image}
                alt=""
                className="h-14 w-14 rounded-full object-cover ring-2 ring-gz-green/40"
                loading="lazy"
              />
              <div>
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-neutral-500">{item.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex gap-1">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-gz-green' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-white/15 p-2 text-white hover:border-gz-green hover:text-gz-green"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-white/15 p-2 text-white hover:border-gz-green hover:text-gz-green"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
