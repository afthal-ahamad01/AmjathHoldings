"use client"

import { useEffect, useState, useRef } from "react"

import Image from "next/image"

import { motion, AnimatePresence } from "framer-motion"
import {  ChevronLeft, ChevronRight} from "lucide-react"
import "../styles/hero.css"

const slides = [
  {
    id: 1,
    title: "COCONUT BASED PRODUCTS",
    subtitle: "Pure Ceylon Coconut Excellence",
    description:
      "Premium coconut oil, desiccated coconut, and coconut-based products sourced from the finest plantations in Sri Lanka.",
    image: "/cocunut.jpeg",
    cta: "Explore Coconut Products",
    link: "/products?category=coconut",
    gradient: "from-amber-100/60 to-yellow-100/60",
    textColor: "text-amber-900",
  },
  {
    id: 2,
    title: "AUTHENTIC SPICES",
    subtitle: "Aromatic Spice Collection",
    description:
      "Hand-picked Ceylon cinnamon, cardamom, cloves, and exotic spices that bring authentic flavors to your kitchen.",
    image: "/spicies.jpeg",
    cta: "Discover Spices",
    link: "/products?category=spices",
    gradient: "from-red-100/60 to-orange-100/60",
    textColor: "text-red-900",
  },
  {
    id: 3,
    title: "TROPICAL FRUITS",
    subtitle: "Fresh Tropical Paradise",
    description:
      "Exotic tropical fruits including mangoes, pineapples, papayas, and seasonal specialties delivered at peak freshness.",
    image: "/mfruit.jpg",
    cta: "Browse Fruits",
    link: "/products?category=fruits",
    gradient: "from-green-100/60 to-emerald-100/60",
    textColor: "text-green-900",
  },
  {
    id: 4,
    title: "HERBAL PRODUCTS",
    subtitle: "Natural Wellness Solutions",
    description:
      "Traditional Ayurvedic herbs and natural wellness products crafted with ancient wisdom and modern quality standards.",
    image: "/herbs.webp",
    cta: "Explore Herbal Range",
    link: "/products?category=herbal",
    gradient: "from-purple-100/60 to-indigo-100/60",
    textColor: "text-purple-900",
  },
  {
    id: 5,
    title: "CEYLON TEA",
    subtitle: "World's Finest Tea",
    description:
      "Premium Ceylon tea from high-grown estates, offering exceptional flavor profiles and elegant packaging options.",
    image: "/tea.jpg",
    cta: "Shop Tea Collection",
    link: "/products?category=tea",
    gradient: "from-teal-100/60 to-cyan-100/60",
    textColor: "text-teal-900",
  },
  {
    id: 6,
    title: "GINGER SHOTS",
    subtitle: "Wellness in Every Shot",
    description:
      "Concentrated ginger wellness shots packed with natural goodness, perfect for boosting immunity and vitality.",
    image: "/ginger.jpg",
    cta: "Try Ginger Shots",
    link: "/products?category=ginger-shots",
    gradient: "from-yellow-100/60 to-amber-100/60",
    textColor: "text-yellow-900",
  },
  {
    id: 7,
    title: "FRESH PRODUCE",
    subtitle: "Farm to Table Excellence",
    description:
      "Fresh fruits and vegetables harvested at peak ripeness and delivered with care to maintain maximum nutrition and flavor.",
    image: "/organic.jpg",
    cta: "Shop Fresh Produce",
    link: "/products?category=fresh",
    gradient: "from-lime-100/60 to-green-100/60",
    textColor: "text-lime-900",
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, ] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 5000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // const togglePlayPause = () => {
  //   setIsPlaying(!isPlaying)
  // }

  return (
    <div className="hhero-slider-container">
      <div className="hhero-slider">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="hero-slide"
          >
            <div className="hhero-background">
              <Image
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt={slides[currentSlide].title}
                fill
                className="hhero-image"
                priority
              />
              <div className={`hhero-overlay bg-gradient-to-r ${slides[currentSlide].gradient}`}></div>
            </div>

            <div className={`hhero-content ${slides[currentSlide].textColor}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hhero-badge"
              >
                <span className="hbadge-text">PREMIUM QUALITY FROM SRI LANKA</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="hhero-title"
              >
                {slides[currentSlide].title}
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="hhero-subtitle"
              >
                {slides[currentSlide].subtitle}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="hhero-description"
              >
                {slides[currentSlide].description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="hhero-actions"
              >
            
              
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="hhero-controls">
          <button onClick={prevSlide} className="nav-button prev" aria-label="Previous slide">
            <ChevronLeft className="nav-icon" />
          </button>

          <button onClick={nextSlide} className="nav-button next" aria-label="Next slide">
            <ChevronRight className="nav-icon" />
          </button>

          {/* <button
            onClick={togglePlayPause}
            className="play-pause-button"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isPlaying ? <Pause className="play-icon" /> : <Play className="play-icon" />}
          </button> */}
        </div>

        {/* Slide Indicators */}
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
              aria-label={`Go to slide ${index + 1}`}
            >
              <span className="indicator-progress">
                {index === currentSlide && (
                  <motion.div
                    className="progress-bar"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                    key={currentSlide}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Slide Counter */}
      
      </div>

      {/* Animated particles */}
      <div className="particles-container">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{ animationDelay: `${i * 0.2}s` }}></div>
        ))}
      </div>
    </div>
  )
}
