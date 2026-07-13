import Header from "@/components/skyagent/Header"
import Hero from "@/components/skyagent/Hero"
import LogoMarquee from "@/components/skyagent/LogoMarquee"
import Features from "@/components/skyagent/Features"
import Testimonial from "@/components/skyagent/Testimonial"
import HowItWorks from "@/components/skyagent/HowItWorks"
import Security from "@/components/skyagent/Security"
import Pricing from "@/components/skyagent/Pricing"
import TestimonialsGrid from "@/components/skyagent/TestimonialsGrid"
import FAQ from "@/components/skyagent/FAQ"
import CTABanner from "@/components/skyagent/CTABanner"
import Footer from "@/components/skyagent/Footer"

export default function SkyAgent() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <Testimonial />
        <HowItWorks />
        <Security />
        <Pricing />
        <TestimonialsGrid />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
