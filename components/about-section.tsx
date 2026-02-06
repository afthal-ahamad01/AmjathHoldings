/* eslint-disable @typescript-eslint/no-unused-vars */

"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../styles/about-section.css"

// Define the interface for your about data
interface AboutSectionData {
  subtitle: string
  title: string
  description1: string
  description2: string
  benefits: string[]
}

export default function AboutSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [aboutData, setAboutData] = useState<AboutSectionData | null>(null)
  const [aboutLoading, setAboutLoading] = useState(true)

  // Default values
  const defaultAboutData: AboutSectionData = {
    subtitle: "ABOUT ALWIS AGRO",
    title: "Sri Lankas Premier Exporter of Fresh Produce",
    description1: "Alwis Agro Exports (Pvt) Ltd is a leading exporter of fresh fruits and vegetables from Sri Lanka. Established with a vision to bring the finest Sri Lankan agricultural products to the global market, we have built a reputation for quality, reliability, and excellence.",
    description2: "Our products are sourced directly from farmers across Sri Lanka, ensuring the freshest produce while supporting local communities and promoting sustainable farming practices.",
    benefits: [
      "Premium Quality Products",
      "Direct from Sri Lankan Farms",
      "Sustainable Farming Practices",
      "Global Export Standards",
      "Reliable Shipping & Logistics"
    ]
  }

   useEffect(() => {
    const fetchAboutData = async () => {
      try {
        setAboutLoading(true)
        const docRef = doc(db, "homeAbout", "content")
        const docSnapshot = await getDoc(docRef)
        
        if (docSnapshot.exists()) {
          const data = docSnapshot.data()
          
          // Validate and transform the data to match our interface
          const transformedData: AboutSectionData = {
            subtitle: typeof data.subtitle === 'string' ? data.subtitle : defaultAboutData.subtitle,
            title: typeof data.title === 'string' ? data.title : defaultAboutData.title,
            description1: typeof data.description1 === 'string' ? data.description1 : defaultAboutData.description1,
            description2: typeof data.description2 === 'string' ? data.description2 : defaultAboutData.description2,
            benefits: Array.isArray(data.benefits) ? data.benefits : defaultAboutData.benefits
          }
          
          setAboutData(transformedData)
        } else {
          // Use default values if no document exists
          setAboutData(defaultAboutData)
        }
      } catch (error) {
        console.error("Error fetching about section data:", error)
        setAboutData(defaultAboutData)
      } finally {
        setAboutLoading(false)
      }
    }

    fetchAboutData()
  }, [])


const displayData = aboutData || {
  subtitle: "ABOUT ALWIS AGRO",
  title: "Sri Lankas Premier Exporter of Fresh Produce",
  description1: "Alwis Agro Exports (Pvt) Ltd is a leading exporter of fresh fruits and vegetables from Sri Lanka...",
  description2: "Our products are sourced directly from farmers across Sri Lanka...",
  benefits: [
    "Premium Quality Products",
    "Direct from Sri Lankan Farms",
    "Sustainable Farming Practices",
    "Global Export Standards",
    "Reliable Shipping & Logistics"
  ]
}

  return (
    <section ref={sectionRef} className="about-section py-20">
      <div className="about-grid">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
          className="about-image-container"
        >
          <div className="about-image-main">
            <Image src="/about.png" alt="About Alwis Agro" fill className="about-img" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="about-image-float top"
          >
            <Image
              src="/bg.jpg"
              alt="Fresh produce"
              width={180}
              height={180}
              className="rounded-lg shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="about-image-float bottom"
          >
            <Image
              src="/about bg.jpg"
              alt="Farming"
              width={200}
              height={200}
              className="rounded-lg shadow-lg"
            />
          </motion.div>
          <div className="about-experience">
            <span className="about-years">13</span>
            <span className="about-years-text">Years of Excellence</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8 }}
          className="about-content"
        >
         <span className="about-subtitle">{displayData.subtitle}</span>
<h2 className="about-title">{displayData.title}</h2>
<p className="about-text">{displayData.description1}</p>
<p className="about-text">{displayData.description2}</p>

           <div className="about-benefits text-black">
            {displayData.benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="benefit-item"
              >
                <CheckCircle2 className="benefit-icon" />
                <span>{benefit}</span>
              </motion.div>
            ))}
          </div>

          <Button
            asChild
            className="about-button bg-green-600 hover:bg-green-700 text-white px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 mt-8"
          >
            <Link href="/about">Learn More About Us</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
