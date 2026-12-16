import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import TravelHealthCheckup from './pages/TravelHealthCheckup'
import MedicalTranslation from './pages/MedicalTranslation'
import CrossBorderCoordination from './pages/CrossBorderCoordination'
import ComplexCaseCoordination from './pages/ComplexCaseCoordination'
import HealthCheckups from './pages/HealthCheckups'
import DentalVeneers from './pages/DentalVeneers'
import MedicalTreatment from './pages/MedicalTreatment'
import HowItWorks from './pages/HowItWorks'
import Concierge from './pages/Concierge'
import ShenzhenHealthJourney from './pages/ShenzhenHealthJourney'
import About from './pages/About'
import FaqPage from './pages/FaqPage'
import FreeConsultation from './pages/FreeConsultation'
import ThankYou from './pages/ThankYou'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import PostEditor from './pages/admin/PostEditor'

export default function App() {
  return (
    <Routes>
      {/* Public site — wrapped in header/footer Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/medical-second-opinion" element={<TravelHealthCheckup />} />
        <Route path="/medical-translation" element={<MedicalTranslation />} />
        <Route path="/cross-border-coordination" element={<CrossBorderCoordination />} />
        <Route path="/complex-case-coordination" element={<ComplexCaseCoordination />} />
        <Route path="/health-checkups" element={<HealthCheckups />} />
        <Route path="/dental-veneers" element={<DentalVeneers />} />
        <Route path="/medical-treatment" element={<MedicalTreatment />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/concierge" element={<Concierge />} />
        <Route path="/shenzhen-health-journey" element={<ShenzhenHealthJourney />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/free-consultation" element={<FreeConsultation />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin — no site header/footer */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/posts/new" element={<PostEditor />} />
      <Route path="/admin/posts/:id/edit" element={<PostEditor />} />
    </Routes>
  )
}
