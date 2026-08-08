import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Destinations from "./components/Destinations"
import Packages from "./components/Packages"
import WhyChooseUs from "./components/WhyChooseUs"
import Stats from "./components/Stats"
import Testimonials from "./components/Testimonials"
import Blog from "./components/Blog"
import TrustSection from "./components/TrustSection"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import SEOJsonLd from "./components/SEOJsonLd"

export default function App() {
  return (
    <div className="font-body">
      <SEOJsonLd />
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Packages />
        <WhyChooseUs />
        <Stats />
        <Testimonials />
        <Blog />
        <TrustSection />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
