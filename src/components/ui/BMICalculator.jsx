import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import { useMemo, useState } from 'react'

function categoryFromBmi(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-sky-400' }
  if (bmi < 25) return { label: 'Healthy range', color: 'text-gz-green' }
  if (bmi < 30) return { label: 'Overweight', color: 'text-amber-400' }
  return { label: 'Obese', color: 'text-red-400' }
}

export default function BMICalculator() {
  const [heightCm, setHeightCm] = useState('170')
  const [weightKg, setWeightKg] = useState('72')

  const result = useMemo(() => {
    const h = Number(heightCm)
    const w = Number(weightKg)
    if (!h || !w || h <= 0 || w <= 0) return null
    const m = h / 100
    const bmi = w / (m * m)
    if (!Number.isFinite(bmi)) return null
    return { bmi: Math.round(bmi * 10) / 10, ...categoryFromBmi(bmi) }
  }, [heightCm, weightKg])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-8"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gz-green/10 blur-2xl" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gz-green">
            <Activity className="h-3.5 w-3.5" aria-hidden />
            BMI snapshot
          </div>
          <h3 className="font-display text-3xl tracking-wide text-white md:text-4xl">
            Know your numbers. Own your progress.
          </h3>
          <p className="mt-2 text-sm text-neutral-400">
            BMI is one data point — not a verdict. Use it as a conversation starter with our coaches.
          </p>
        </div>
        <div className="w-full max-w-sm space-y-4">
          <label className="block text-sm text-neutral-400">
            Height (cm)
            <input
              type="number"
              min="100"
              max="250"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-gz-black/80 px-4 py-3 text-white outline-none ring-gz-green/40 focus:ring-2"
            />
          </label>
          <label className="block text-sm text-neutral-400">
            Weight (kg)
            <input
              type="number"
              min="30"
              max="250"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-gz-black/80 px-4 py-3 text-white outline-none ring-gz-green/40 focus:ring-2"
            />
          </label>
          <div className="rounded-2xl border border-white/10 bg-gz-black/60 p-4">
            {result ? (
              <>
                <p className="text-xs uppercase tracking-widest text-neutral-500">Your BMI</p>
                <p className="font-display text-5xl text-white">{result.bmi}</p>
                <p className={`mt-1 text-sm font-medium ${result.color}`}>{result.label}</p>
              </>
            ) : (
              <p className="text-sm text-neutral-500">Enter valid height and weight.</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
