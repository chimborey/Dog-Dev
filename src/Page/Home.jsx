import React from 'react'
import Hero from '../Components/Hero'
import ServicesUs from '../Components/ServicesUs'
import AboutUs from '../Components/AboutUs'
import BlogUs from '../Components/BlogUs'
import FaqUs from '../Components/FaqUs'
import ContactUs from '../Components/ContactUs'


const Home = () => {
  return (
    <main>
      <Hero />
      <ServicesUs />
      <AboutUs />
      <BlogUs />
      <ContactUs />
      <FaqUs />
    </main>
  )
}

export default Home