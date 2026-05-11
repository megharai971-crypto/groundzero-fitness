import { Link } from 'react-router-dom'
import { testimonials } from '../../data/testimonials'
import SectionTitle from '../ui/SectionTitle'
import TestimonialsSlider from '../ui/TestimonialsSlider'

export default function HomeTestimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Member voices"
          title="They came for a gym. They stayed for the standard."
        />
        <TestimonialsSlider items={testimonials} />
        <p className="mt-8 text-center text-sm text-neutral-500">
          <Link to="/testimonials" className="text-gz-green hover:text-white">
            Read all reviews & transformations →
          </Link>
        </p>
      </div>
    </section>
  )
}
