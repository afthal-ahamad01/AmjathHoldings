import FeaturedProducts from "@/components/featured-products"
import Hero from "../components/hero"
import AboutSection from "@/components/about-section"
import ContactSection from "@/components/contact-section"

import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div>
      <Header/>
      <Hero />
      <div className="container mx-auto px-4">
      <FeaturedProducts/>
      <AboutSection/>
      {/* <Testimonials/> */}
      <ContactSection/>
   
      </div>
         <Footer/>
    </div>
  )
}
