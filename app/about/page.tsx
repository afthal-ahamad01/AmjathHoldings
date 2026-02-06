import AboutHero from "@/components/about/about-hero"
import Mission from "@/components/about/mission"
import Values from "@/components/about/values"

import { Breadcrumb } from "@/components/breadcrumb"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      <Header/>
      <AboutHero />

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about", active: true },
          ]}
        />

        <div className="max-w-7xl mx-auto">
          <Mission />
          <Values />
    
        </div>
      </div>
           <Footer/>
    </div>
  )
}
