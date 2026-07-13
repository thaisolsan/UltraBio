import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import DeveloperSection from "@/components/DeveloperSection"
import WhySection from "@/components/WhySection"
import HowItWorksSection from "@/components/HowItWorksSection"
import DemoSection from "@/components/DemoSection"
import ResultsSection from "@/components/ResultsSection"
import AISection from "@/components/AISection"
import PricingSection from "@/components/PricingSection"
import GuaranteeSection from "@/components/GuaranteeSection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <DeveloperSection />
        <WhySection />
        <HowItWorksSection />
        <DemoSection />
        <ResultsSection />
        <AISection />
        <PricingSection />
        <GuaranteeSection />
      </main>
      <Footer />
    </div>
  )
}
