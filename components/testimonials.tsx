"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import "../styles/testimonials.css"

interface Testimonial {
  id: number
  name: string
  position: string
  company: string
  image: string
  quote: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Smith",
    position: "Purchasing Manager",
    company: "Global Foods Inc.",
    image: "/person.jpg",
    quote:
      "Working with Alwis Agro has been a game-changer for our business. Their consistent quality and reliable delivery have made them our preferred supplier for tropical fruits and vegetables.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "CEO",
    company: "Fresh Market Europe",
    image: "/person.jpg",
    quote:
      "The quality of produce we receive from Alwis Agro is exceptional. Our customers can taste the difference, and that's why we've been partners for over 5 years now.",
  },
  {
    id: 3,
    name: "David Chen",
    position: "Import Director",
    company: "Asian Grocers Ltd",
    image: "/person.jpg",
    quote:
      "Alwis Agro understands our specific requirements and consistently delivers products that meet our high standards. Their attention to detail in packaging and shipping is impressive.",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [autoplay, setAutoplay] = useState(true)

  const nextTestimonial = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 5000)

    return () => clearInterval(interval)
  }, [current, autoplay])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  return (
    <section ref={sectionRef} className="testimonials-section py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="testimonials-header"
      >
        <h2 className="testimonials-title">What Our Clients Say</h2>
        <div className="testimonials-divider">
          <span className="divider-dot"></span>
          <span className="divider-line"></span>
          <span className="divider-dot"></span>
        </div>
      </motion.div>

      <div
        className="testimonials-carousel"
        onMouseEnter={() => setAutoplay(false)}
        onMouseLeave={() => setAutoplay(true)}
      >
        <button onClick={prevTestimonial} className="testimonial-arrow prev" aria-label="Previous testimonial">
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div className="testimonials-container">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="testimonial-card"
            >
              <div className="testimonial-quote-icon">
                <Quote className="h-12 w-12 text-green-100" />
              </div>
              <p className="testimonial-text">{testimonials[current].quote}</p>
              <div className="testimonial-author">
                <div className="testimonial-author-image">
                  <Image
                    src={testimonials[current].image || "/placeholder.svg"}
                    alt={testimonials[current].name}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                </div>
                <div className="testimonial-author-info">
                  <h4 className="testimonial-author-name">{testimonials[current].name}</h4>
                  <p className="testimonial-author-position">
                    {testimonials[current].position}, {testimonials[current].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button onClick={nextTestimonial} className="testimonial-arrow next" aria-label="Next testimonial">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="testimonial-dots">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`testimonial-dot ${current === index ? "active" : ""}`}
            onClick={() => {
              setDirection(index > current ? 1 : -1)
              setCurrent(index)
            }}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
