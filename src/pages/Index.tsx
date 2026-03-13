import React from 'react'
import Navigation from '../components/Navigation'
import HeroSection from '../components/HeroSection'
import ClientLogos from '../components/ClientLogos'
import ProblemSection from '../components/ProblemSection'
import ChannelsSection from '../components/ChannelsSection'
import FeaturesSection from '../components/FeaturesSection'
import HowItWorksSection from '../components/HowItWorksSection'
import TestimonialsSection from '../components/TestimonialsSection'
import PricingSection from '../components/PricingSection'
import FooterCTA from '../components/FooterCTA'
import Footer from '../components/Footer'

const Index: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ClientLogos />
        <ProblemSection />
        <ChannelsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingSection />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  )
}

export default Index
