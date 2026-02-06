
"use client"
import * as React from "react"
import { Breadcrumb } from "@/components/breadcrumb"
import Image from "next/image"
import Link from "next/link"
import { notFound, useRouter } from "next/navigation"
import { ArrowLeft, CheckCircle, Package } from "lucide-react"
import "../../../styles/product-details.css"
import { collection, query, where, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface ProductFeature {
  title: string
  description: string
}

interface Product {
  id: string
  slug: string
  name: string
  description?: string
  priceEnabled: boolean 
  price: number | string
  priceUnit: string
  category: string
  origin: string
  processing: string
  packaging: string
  shelfLife:string
  moq: string
  availability: string,
  image?: string
  highlights?: string[]
  certifications?: string[]
  availableSizes?: Array<{ value: string; unit: string }>
  features?: ProductFeature[]
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params)   // ✅ unwrap the Promise

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

useEffect(() => {
  const fetchProduct = async () => {
    try {
      const q = query(collection(db, "products"), where("slug", "==", slug))
      const querySnapshot = await getDocs(q)

      if (querySnapshot.empty) {
        return notFound()
      }

      const doc = querySnapshot.docs[0]
      const productData = doc.data()

      const price = typeof productData.price === "string" 
        ? parseFloat(productData.price) 
        : productData.price

      setProduct({
        id: doc.id,
        ...productData,
        price: price || 0,
        priceEnabled: productData.priceEnabled !== undefined ? productData.priceEnabled : price > 0, // Handle backward compatibility
      } as Product)
    } catch (error) {
      console.error("Error fetching product:", error)
      router.push("/products")
    } finally {
      setLoading(false)
    }
  }

  fetchProduct()
}, [slug, router])

  function ProductFeaturesTabs({ features }: { features?: ProductFeature[] }) {
    const [activeTab, setActiveTab] = useState(0)
    
    if (!features || features.length === 0) return null

    return (
      <div className="product-features">
        <h3>Product Features</h3>
        <div className="features-tabs">
          <div className="tabs-header">
            {features.map((feature, index) => (
              <button
                key={index}
                className={`tab-button ${index === activeTab ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                {feature.title}
              </button>
            ))}
          </div>
          <div className="tab-content">
            <p>{features[activeTab].description}</p>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="product-detail-page">
        <section className="product-hero">
          <div className="phero-background">
            <Image src="/ctrees.jpg" alt="Loading..." fill className="phero-bg-image" priority />
            <div className="phero-overlay"></div>
            <div className="phero-content">
              <div className="loading-spinner"></div>
              <p>Loading product details...</p>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <section className="product-hero">
          <div className="phero-background">
            <Image src="/ctrees.jpg" alt="Not found" fill className="phero-bg-image" priority />
            <div className="phero-overlay"></div>
            <div className="phero-content">
              <h1>Product not found</h1>
              <button 
                onClick={() => router.push("/products")}
                className="back-button"
              >
                <ArrowLeft className="back-icon" />
                Back to Products
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

 const handleOrderNow = () => {
    // Store the product ID in sessionStorage before navigating
    if (product) {
      sessionStorage.setItem('selectedProduct', JSON.stringify({
        id: product.id,
        name: product.name,
        availableSizes: product.availableSizes
      }))
    }
    router.push('/order-now')
  }

  return (
    <div className="product-detail-page">
      {/* Hero Section */}
      <section className="product-hero">
        <div className="phero-background">
          <Image src="/ctrees.jpg" alt="Sri Lankan plantation background" fill className="phero-bg-image" priority />
          <div className="phero-overlay"></div>
          <div className="phero-content">
            <div className="phero-text">
              <h1 className="phero-title">WHAT WE DO</h1>
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Products", href: "/products" },
                  { label: product.name, href: `/products/${product.slug}`, active: true },
                ]}
              />
              <p className="hero-tagline">Quality the right choice, from our treasure troves to your home...</p>
            </div>
          </div>
        </div>

        <div className="phero-image-section">
          <div className="product-showcase">
            <div className="showcase-inner">
              <Image 
                src={product.image || "/cocunut.jpeg"} 
                alt={`${product.name} showcase`} 
                fill 
                className="showcase-image" 
                priority 
              />
            </div>
          </div>
        </div>

        <div className="back-link">
          <Link href={`/products`} className="back-button">
            <ArrowLeft className="back-icon" />
            Back to Products
          </Link>
        </div>
      </section>

      {/* Product Details Section */}
      <section className="product-details">
        <div className="container">
          <div className="details-grid">
            {/* Product Image */}
            <div className="product-image-section">
              <div className="main-image">
                <Image 
                  src={product.image || "/cocunut.jpeg"} 
                  alt={product.name} 
                  width={500} 
                  height={500} 
                  className="product-image" 
                />
              </div>
            </div>

            {/* Product Information */}
            <div className="dproduct-info">
              <div className="dproduct-header">
                <div className="dproduct-category">{product.category}</div>
                <h1 className="dproduct-title">{product.name}</h1>
              </div>

             <div className="dproduct-price">
  {product.priceEnabled ? (
    <div className="dprice-main">
      <span className="dprice">
        ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
      </span>
      <span className="dprice-unit">{product.priceUnit}</span>
    </div>
  ) : (
    <div className="contact-price">
      <span className="contact-price-text">Negotiable</span>
    </div>
  )}
  <div className="dprice-note">Bulk pricing available</div>
</div>

              {/* Available Sizes Section */}
              <div className="available-sizes">
                <h3>Available Sizes</h3>
                <div className="sizes-grid">
                  {product.availableSizes?.map((size, index) => (
                    <div key={index} className="size-option">
                      <span className="size-value">{size.value}</span>
                      <span className="size-unit">{size.unit}</span>
                    </div>
                  )) || (
                    <>
                      <div className="size-option">
                        <span className="size-value">50</span>
                        <span className="size-unit">ml</span>
                      </div>
                      <div className="size-option">
                        <span className="size-value">100</span>
                        <span className="size-unit">ml</span>
                      </div>
                    </>
                  )}
                </div>
                <p className="sizes-note">Custom packaging sizes available for bulk orders</p>
              </div>

              <div className="product-description">
                <h3>Product Description</h3>
                <p>
                  {product.description || `Premium ${product.name} sourced directly from certified Sri Lankan farms and plantations. Our ${product.name.toLowerCase()} undergoes rigorous quality control processes to ensure it meets international export standards and delivers exceptional taste and nutritional value.`}
                </p>
                <p>
                  Produced by Waguruwelamills with high quality standards. After careful selection and processing, our
                  products are subjected to comprehensive quality testing and packed in both bulk and consumer formats
                  to meet diverse international market requirements.
                </p>

                 {/* Product Features Tabs */}
              <ProductFeaturesTabs features={product.features} />

               <div className="description-highlights">
  {product.highlights?.length ? (
    product.highlights.map((highlight, index) => (
      <div key={index} className="highlight-item">
        <CheckCircle className="highlight-icon" />
        <span>{highlight}</span>
      </div>
    ))
  ) : (
    // Default highlights if none exist in database
    <>
      <div className="highlight-item">
        <CheckCircle className="highlight-icon" />
        <span>100% Natural & Organic</span>
      </div>
      <div className="highlight-item">
        <CheckCircle className="highlight-icon" />
        <span>Export Quality Certified</span>
      </div>
      <div className="highlight-item">
        <CheckCircle className="highlight-icon" />
        <span>Sustainably Sourced</span>
      </div>
    </>
  )}
</div>
              </div>
               {/* Specifications */}
              <div className="dproduct-specs">
                <h3>Product Specifications</h3>
                <div className="dspecs-grid">
                  <div className="dspec-item">
                    <span className="dspec-label">Origin:</span>
                    <span className="dspec-value">{product.origin}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">Category:</span>
                    <span className="dspec-value">{product.category}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">Processing:</span>
                    <span className="dspec-value">{product.processing}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">Packaging:</span>
                    <span className="dspec-value">{product.packaging}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">Shelf Life:</span>
                    <span className="dspec-value">{product.shelfLife}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">Certifications:</span>
                    <span className="dspec-value">   {product.certifications?.length ? (
    product.certifications.map((certificate, index) => (
      <div key={index} className="dspec-item">
        <div className="dspec-icon" />
        <span>{certificate}</span>
      </div>
    ))
  ) : (
    // Default highlights if none exist in database
    <>
      <div className="highlight-item">
        <div className="highlight-icon" />
        <span>ISO 22000</span>
      </div>
      <div className="highlight-item">
        <div className="highlight-icon" />
        <span>HACCP</span>
      </div>
      <div className="highlight-item">
        <div className="highlight-icon" />
        <span>Organic</span>
      </div>
    </>
  )}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">MOQ:</span>
                    <span className="dspec-value">{product.moq}</span>
                  </div>
                  <div className="dspec-item">
                    <span className="dspec-label">Availability:</span>
                    <span className="dspec-value availability">{product.availability}</span>
                  </div>
                </div>
              </div>

               <div className="product-actions">
        <Button 
          size="lg" 
          className="porder-now-btn"
          onClick={handleOrderNow}
        >
          <Package className="btn-icon" />
          Order Now
        </Button>
      </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}