import { faqs } from '../../data/faq'
import SectionTitle from '../ui/SectionTitle'
import FAQAccordion from '../ui/FAQAccordion'

export default function HomeFAQ() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="FAQ"
          title="Answers before you chalk your hands"
        />
        <FAQAccordion items={faqs} />
      </div>
    </section>
  )
}
