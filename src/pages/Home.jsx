import HomeAboutPreview from '../components/home/HomeAboutPreview'
import HomeBMI from '../components/home/HomeBMI'
import HomeFAQ from '../components/home/HomeFAQ'
import HomeGalleryPreview from '../components/home/HomeGalleryPreview'
import HomeHero from '../components/home/HomeHero'
import HomeMapCTA from '../components/home/HomeMapCTA'
import HomeMembershipPreview from '../components/home/HomeMembershipPreview'
import HomeServicesPreview from '../components/home/HomeServicesPreview'
import HomeTestimonials from '../components/home/HomeTestimonials'
import HomeTrainersPreview from '../components/home/HomeTrainersPreview'
import HomeTransformations from '../components/home/HomeTransformations'
import HomeWhyChoose from '../components/home/HomeWhyChoose'
import SEO from '../components/seo/SEO'

export default function Home() {
  return (
    <>
      <SEO
        title="Elite Gym in Guwahati"
        description="Ground Zero Gym & Fitness Panjabari — strength training, conditioning, personal training, and transformation programs in Guwahati, Assam."
        path="/"
      />
      <HomeHero />
      <HomeAboutPreview />
      <HomeServicesPreview />
      <HomeMembershipPreview />
      <HomeTrainersPreview />
      <HomeTransformations />
      <HomeTestimonials />
      <HomeBMI />
      <HomeWhyChoose />
      <HomeGalleryPreview />
      <HomeFAQ />
      <HomeMapCTA />
    </>
  )
}
