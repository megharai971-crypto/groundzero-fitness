import SectionTitle from '../ui/SectionTitle'
import BMICalculator from '../ui/BMICalculator'

export default function HomeBMI() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Tools"
          title="Track the metrics that matter"
          subtitle="Pair data with coaching — that’s where stubborn plateaus break."
        />
        <BMICalculator />
      </div>
    </section>
  )
}
