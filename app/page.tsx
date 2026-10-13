import Navbar from '@/components/Navbar'
import AboutPassion from '@/components/sections/AboutPassion'
import ContactSection from '@/components/sections/ContactSection'
import DryBarAndBrows from '@/components/sections/DryBarAndBrows'
import EditorialServices from '@/components/sections/EditorialServices'
import FAQSection from '@/components/sections/FAQSection'
import Footer from '@/components/sections/Footer'
import HairServicesAccordion from '@/components/sections/HairServicesAccordion'
import HeroParallax from '@/components/sections/HeroParallex'
import InstagramReelsFeed from '@/components/sections/InstagramReelsFeed'
import SignatureHeadSpa from '@/components/sections/SignatureHeadSpa'
import TestimonialCarousel from '@/components/sections/TestimonialCarousel'
import React from 'react'

function page() {
  return (
    <div>
     <Navbar />
     <HeroParallax />
     <SignatureHeadSpa />
     <AboutPassion />
     <EditorialServices/>
     <HairServicesAccordion />
     <DryBarAndBrows />
     <TestimonialCarousel/>
     <FAQSection />
     <ContactSection />
     <InstagramReelsFeed/>
     <Footer />
    </div>
  )
}

export default page