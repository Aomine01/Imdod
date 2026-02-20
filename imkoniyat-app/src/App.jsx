import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import HeroSection from './sections/HeroSection'
import MarketplaceSection from './sections/MarketplaceSection'
import CorporateSection from './sections/CorporateSection'
import FoundersSection from './sections/FoundersSection'
import InvestorsSection from './sections/InvestorsSection'
import FooterSection from './sections/FooterSection'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'

function LandingPage() {
  return (
    <>
      <Navigation />
      <main className="relative bg-[#0B0F17]">
        <HeroSection />
        <MarketplaceSection />
        <CorporateSection />
        <FoundersSection />
        <InvestorsSection />
        <FooterSection />
      </main>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
