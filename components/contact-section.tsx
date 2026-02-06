"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"
import "../styles/contact-section.css"

export default function ContactSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="contact-cta py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.6 }}
        className="cta-container"
      >
        <div className="cta-content">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="cta-title"
          >
            Ready to Place an Order?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="cta-text"
          >
            Contact us today to discuss your requirements. We offer competitive prices, reliable shipping, and excellent
            customer service.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="cta-contact-info"
          >
            <div className="cta-contact-item">
              <Phone className="cta-icon" />
              <a href="tel:+94777845511" className="cta-contact-text">
                +94 777 845 511
              </a>
            </div>
            <div className="cta-contact-item">
              <Mail className="cta-icon" />
              <a href="mailto:alwisagro@gmail.com" className="cta-contact-text">
                alwisagro@gmail.com
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="cta-actions"
          >
            <Button
              asChild
              className="cta-button primary bg-white text-green-900 hover:bg-green-50 px-8 py-6 rounded-full text-lg font-medium transition-all duration-300"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="cta-button secondary border-2 border-white text-green-900 hover:bg-white/10 px-8 py-6 rounded-full text-lg font-medium transition-all duration-300"
            >
              <Link href="/order-now">Order Products</Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
