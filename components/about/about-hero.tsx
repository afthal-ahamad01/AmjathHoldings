"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import "../../styles/about/about-hero.css"

export default function AnimatedAboutHero() {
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
            <h1 className="ahero-title">ABOUT US</h1>
            <p className="ahero-subtitle">
              Delivering the finest Sri Lankan agricultural products to the global market since 2010, with a commitment
              to quality, sustainability, and community development.
            </p>
          </div>
        </div>
      </div>

      {/* <div className="hero-image-section">
        <div className="product-showcase">
          <div className="showcase-inner">
            <Image
              src="/grenn0bg.jpeg"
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
