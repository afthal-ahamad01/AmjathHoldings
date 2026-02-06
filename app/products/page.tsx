/* eslint-disable react/no-unescaped-entities */

"use client"

import { useState, useEffect, useMemo } from "react"
import { ProductGrid } from "@/components/product-grid"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Grid, List, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import "../../styles/product-page.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  image: string
  category: string
  rating?: number
  featured?: boolean
  priceUnit?: string
}

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Name A-Z", value: "name-asc" },
  { label: "Name Z-A", value: "name-desc" },
  { label: "Price Low to High", value: "price-asc" },
  { label: "Price High to Low", value: "price-desc" },
  { label: "Rating", value: "rating" },
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
   const router = useRouter();

  // Fetch products from Firebase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const querySnapshot = await getDocs(collection(db, "products"))
        const productsData = querySnapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            name: data.name || '',
            slug: data.slug || '',
            description: data.description || '',
            price: data.price || 0,
            image: data.image || '/placeholder.svg',
            category: data.category || '',
            rating: data.rating || 0,
            featured: data.featured || false,
            priceUnit: data.priceUnit || ''
          } as Product
        })
        setProducts(productsData)
      } catch (err) {
        console.error("Error loading products:", err)
        setError("Failed to load products. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Generate categories dynamically from products
  const categories = useMemo(() => {
    if (!products.length) return []
    
    const categoryCounts = products.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const allCategories = Object.entries(categoryCounts).map(([name, count]) => ({
      name,
      value: name,
      count
    }))

    return [
      { name: "All Products", value: "all", count: products.length },
      ...allCategories
    ]
  }, [products])

  const filteredProducts = useMemo(() => {
    if (loading || error) return []

    let filtered = [...products]

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description?.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Sort products
    switch (sortBy) {
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "name-desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name))
        break
      case "price-asc":
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
        break
      case "price-desc":
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
        break
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      default:
        // Featured - keep original order
        break
    }

    return filtered
  }, [selectedCategory, searchQuery, sortBy, products, loading, error])

  if (loading) {
    return (
      <div className="products-page">
        <Header/>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
        <Footer/>
      </div>
    )
  }

  if (error) {
    return (
      <div className="products-page">
        <Header/>
        <div className="error-container">
          <p>{error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
        <Footer/>
      </div>
    )
  }

  return (
    <div className="products-page">
      <Header/>
      
      {/* Hero Section */}
      <section className="products-hero">
        <div className="phero-background">
          <Image
            src="/ctrees.jpg"
            alt="Sri Lankan plantation background"
            fill
            className="phero-bg-image"
            priority
          />
          <div className="phero-overlay"></div>
          <div className="phero-content">
            <div className="phero-text">
              <h1 className="phero-title">OUR PRODUCTS</h1>
              <p className="phero-subtitle">EXPORT OPPORTUNITY</p>
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Products", href: "/products", active: true },
                ]}
              />
              <p className="phero-description">
                Discover our extensive collection of premium Sri Lankan agricultural products, sourced directly from
                certified farms and processed to international export standards.
              </p>
            </div>
          </div>
        </div>

        <div className="phero-image-section">
          <div className="product-showcase">
            <div className="showcase-inner">
              <Image
                src="/herbs.webp"
                alt="Premium product collection"
                fill
                className="showcase-image"
                priority
              />
            </div>
          </div>
        </div>

        <div className="back-link">
          <Link href="/" className="back-button">
            <ArrowLeft className="back-icon" />
            Back to Home
          </Link>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="pcontainer">
          {/* Category Navigation */}
          <div className="pcategory-nav">
            <h2 className="psection-title">Product Categories</h2>
            <div className="pcategory-buttons">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`pcategory-btn ${selectedCategory === category.value ? "active" : ""}`}
                >
                  <span className="pcategory-name">{category.name}</span>
                  <span className="pcategory-count">({category.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="filters-section">
            <div className="search-container">
              <div className="search-input-wrapper">
                <Search className="search-icon" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            <div className="filter-controls">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="sort-select">
                  <Filter className="filter-icon" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="view-toggle">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="view-btn"
                >
                  <Grid className="view-icon" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="view-btn"
                >
                  <List className="view-icon" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="results-info">
            <p className="results-text">
              Showing {filteredProducts.length} of {products.length} products
              {selectedCategory !== "all" && (
                <span className="category-filter">
                  {" "}
                  in {categories.find((c) => c.value === selectedCategory)?.name}
                </span>
              )}
              {searchQuery && <span className="search-filter"> matching "{searchQuery}"</span>}
            </p>
          </div>

          {/* Products Grid */}
         <div className={`pproducts-container ${viewMode}`}>
  {filteredProducts.length > 0 ? (
 // Keep your existing products page code, but modify the ProductGrid click handler:
<ProductGrid 
  products={filteredProducts} 
  viewMode={viewMode}
  onProductClick={(product) => router.push(`/products/${product.slug}`)} 
/>
            ) : (
              <div className="no-products">
                <div className="no-products-content">
                  <h3>No products found</h3>
                  <p>Try adjusting your search or filter criteria</p>
                  <Button
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory("all")
                    }}
                    className="clear-filters-btn"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  )
}