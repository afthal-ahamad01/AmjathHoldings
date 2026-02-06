"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import "../styles/about/about-hero.css"

export default function ContactHero() {
  return (
    <section className="about-hero">
      <div className="hero-background">
        <Image
          src="/ctrees.jpg"
          alt="Sri Lankan Agricultural Heritage"
          fill
          className="hero-bg-image"
          priority
        />
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-text">
            <h1 className="ahero-title">Contact US</h1>
            <p className="hero-subtitle">
             We would love to hear from you. Reach out to us for inquiries, orders, or any information about our products.
            </p>
          </div>
        </div>
      </div>

      {/* <div className="hero-image-section">
        <div className="product-showcase">
          <div className="showcase-inner">
            <Image
              src="/tea.jpg"
              alt="Premium Sri Lankan Products"
              fill
              className="showcase-image"
            />
          </div>
        </div>
      </div> */}

      <div className="back-link">
        <Link href="/" className="back-button">
          <ArrowLeft className="back-icon" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}
