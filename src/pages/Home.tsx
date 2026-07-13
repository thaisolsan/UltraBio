import { useEffect } from "react"
import Header from "@/components/landing/Header"
import Hero from "@/components/landing/Hero"
import LogoMarquee from "@/components/landing/LogoMarquee"
import Features from "@/components/landing/Features"
import Testimonial from "@/components/landing/Testimonial"
import HowItWorks from "@/components/landing/HowItWorks"
import ConciergeDemo from "@/components/landing/ConciergeDemo"
import Niches from "@/components/landing/Niches"
import Pricing from "@/components/landing/Pricing"
import TestimonialsGrid from "@/components/landing/TestimonialsGrid"
import FAQ from "@/components/landing/FAQ"
import CTABanner from "@/components/landing/CTABanner"
import Footer from "@/components/landing/Footer"
import { trackEvent } from "@/lib/tracking"

export default function Home() {
  useEffect(() => {
    void trackEvent("page_view", "/")
  }, [])

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <Testimonial />
        <HowItWorks />
        <ConciergeDemo />
        <Niches />
        <Pricing />
        <TestimonialsGrid />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
