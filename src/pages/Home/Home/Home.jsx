import React from 'react'
import Banner from '../Banner/Banner'
import Services from '../services/Services'
import BrandLogo from '../Brandlogo/BrandLogo'
import BeMerchant from '../BeMerchant/BeMerchant'
import FeaturesSection from '../FeatureSection/FeaturesSection'
import HowItWorks from '../HowItWorks/HowItWorks'
import TestimonialSlider from '../TestimonialSlider/TestimonialSlider'
import Faq from '../Faq/Faq'
import FeaturesStats from '../FeatureStates/FeaturesStates'

export default function Home() {
  
  return (
    <div className='bg-[#EAECED]'>
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <FeaturesStats></FeaturesStats>
      <Services></Services>
      <BrandLogo></BrandLogo>
      <FeaturesSection></FeaturesSection>
      <BeMerchant></BeMerchant>
      <TestimonialSlider></TestimonialSlider>
      <Faq></Faq>
    </div>
  )
}
