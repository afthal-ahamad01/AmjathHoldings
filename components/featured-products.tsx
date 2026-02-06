"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../styles/featured-products.css"

interface Product {
  id: string
  name: string
  description: string
  image: string
  price: number
  slug: string
  category: string
  featured?: boolean
  priceUnit?: string
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState("All")
  const [scrollPosition, setScrollPosition] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Fetch featured products from Firebase
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true)
        const querySnapshot = await getDocs(collection(db, "products"))
        const productsData = querySnapshot.docs
          .map(doc => {
            const data = doc.data()
            return {
              id: doc.id,
              name: data.name || '',
              description: data.description || '',
              image: data.image || '/placeholder.svg',
              price: data.price || 0,
              slug: data.slug || '',
              category: data.category || '',
              featured: data.featured || false,
              priceUnit: data.priceUnit || ''
            } as Product
          })
          .filter(product => product.featured) // Only keep featured products
        
        setProducts(productsData)
      } catch (err) {
        console.error("Error loading featured products:", err)
        setError("Failed to load featured products. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProducts()
  }, [])

  // Group products by category
  const productData = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = []
    }
    acc[product.category].push(product)
    return acc
  }, {} as Record<string, Product[]>)

  // Add "All" category that contains all featured products
  const categories = ["All", ...Object.keys(productData)]
  const currentProducts = activeCategory === "All" ? products : productData[activeCategory] || []

  const handleScroll = (direction: "left" | "right") => {
    const container = document.querySelector(".products-scroll-container") as HTMLElement
    if (!container) return

    const scrollAmount = 300
    const newPosition =
      direction === "left"
        ? Math.max(0, scrollPosition - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount)

    container.scrollTo({ left: newPosition, behavior: "smooth" })
    setScrollPosition(newPosition)
  }

  const updateScrollButtons = () => {
    const container = document.querySelector(".products-scroll-container") as HTMLElement
    if (!container) return

    const currentScroll = container.scrollLeft
    setCanScrollLeft(currentScroll > 0)
    setCanScrollRight(currentScroll < container.scrollWidth - container.clientWidth - 10)
    setScrollPosition(currentScroll)
  }

  useEffect(() => {
    const container = document.querySelector(".products-scroll-container") as HTMLElement
    if (container) {
      container.addEventListener("scroll", updateScrollButtons)
      updateScrollButtons()
      return () => container.removeEventListener("scroll", updateScrollButtons)
    }
  }, [activeCategory, products])

  if (loading) {
    return (
      <section className="featured-products-showcase">
        <div className="fcontainer">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading featured products...</p>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="featured-products-showcase">
        <div className="fcontainer">
          <div className="error-container">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        </div>
      </section>
    )
  }

  if (products.length === 0) {
    return null // Don't render anything if there are no featured products
  }

  return (
    <section className="featured-products-showcase">
      <div className="fcontainer">
        <div className="featured-header">
          <h2 className="featured-title">Our Premium Products</h2>
          <p className="featured-subtitle">Quality exports from Sri Lanka</p>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-tab ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Showcase */}
        <div className="products-showcase">
          <button
            className={`scroll-button scroll-left ${!canScrollLeft ? "disabled" : ""}`}
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
          >
            <ChevronLeft size={20} />
          </button>

          <div className="products-scroll-container">
            <div className="fproducts-grid">
              {currentProducts.map((product) => (
                <Link href={`/products/${product.slug}`} key={product.id} className="fproduct-card">
                  <div className="fproduct-image-container">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={150}
                      height={200}
                      className="fproduct-image"
                    />
                  </div>
                  <div className="fproduct-info">
                    <h3 className="fproduct-name">{product.name}</h3>
                    {/* <p className="fproduct-description">{product.description}</p> */}
                    {/* Uncomment if you want to show price */}
                    {/* <span className="product-price">
                      ${product.price.toFixed(2)} {product.priceUnit && `per ${product.priceUnit}`}
                    </span> */}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <button
            className={`scroll-button scroll-right ${!canScrollRight ? "disabled" : ""}`}
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}