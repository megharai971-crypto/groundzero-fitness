import { Outlet } from 'react-router-dom'
import FloatingWhatsApp from './FloatingWhatsApp'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollProgress from './ScrollProgress'
import ScrollToTop from './ScrollToTop'
import StickyCTA from './StickyCTA'
import FreeTrialPopup from '../ui/FreeTrialPopup'
import MembershipModal from '../ui/MembershipModal'

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col bg-gz-black">
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pb-24 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StickyCTA />
      <MembershipModal />
      <FreeTrialPopup />
    </div>
  )
}
