import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Eye, Heart } from "lucide-react"
import type { Product } from "@/lib/types"
import "../styles/product-page.css"

interface ProductGridProps {
  products: Product[]
  viewMode: "grid" | "list"
  onProductClick?: (product: Product) => void // Add this line
}

export function ProductGrid({ products, viewMode = "grid" }: ProductGridProps) {
  if (viewMode === "list") {
    return (
      <div className="products-list">
        {products.map((product) => (
          <div key={product.id} className="product-list-item">
            <div className="product-image-container">
              <Link  key={product.id} 
          href={`/products/${product.slug}`}>
                <Image
                  src={product.image || "/placeholder.svg?height=150&width=150"}
                  alt={product.name}
                  width={150}
                  height={150}
                  className="product-image"
                />
              </Link>
              <div className="product-badge">
                <Badge className="export-badge">Export Quality</Badge>
              </div>
            </div>

            <div className="product-details">
              <div className="product-header">
                <Badge variant="secondary" className="category-badge">
                  {product.category}
                </Badge>
                <div className="product-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`star ${i < (product.rating || 5) ? "filled" : ""}`} />
                  ))}
                  <span className="rating-text">({product.rating || 5}.0)</span>
                </div>
              </div>

              <Link href={`/products/${product.slug}`}>
                <h3 className="product-title">{product.name}</h3>
              </Link>

              <p className="product-description">
                {product.description ||
                  `Premium ${product.name.toLowerCase()} sourced from certified Sri Lankan farms with international quality standards and export-grade processing.`}
              </p>

              <div className="product-specs">
                <div className="spec-item">
                  <span className="spec-label">Origin:</span>
                  <span className="spec-value">Sri Lanka</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Quality:</span>
                  <span className="spec-value">Export Grade</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Packaging:</span>
                  <span className="spec-value">Bulk & Retail</span>
                </div>
              </div>

              <div className="product-footer">
                <div className="price-section">
                
                  <span className="bulk-note">Bulk pricing available</span>
                </div>

                <div className="product-actions">
                  <Button variant="outline" size="sm" className="action-btn bg-transparent">
                    <Heart className="action-icon" />
                  </Button>
                  <Button variant="outline" size="sm" className="action-btn bg-transparent">
                    <Eye className="action-icon" />
                  </Button>

                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="pproducts-grid">
      {products.map((product) => (
        <div key={product.id} className="pproduct-card">
          <div className="pproduct-image-wrapper">
            <Link href={`/products/${product.slug}`}>
              <Image
                src={product.image || "/placeholder.svg?height=280&width=280"}
                alt={product.name}
                width={280}
                height={280}
                className="pproduct-image"
              />
            </Link>

            <button className="wishlist-btn">
              <Heart className="heart-icon" />
            </button>

            <div className="product-badges">
              <Badge className="export-badge">Export Quality</Badge>
              <Badge className="category-badge">{product.category}</Badge>
            </div>
          </div>

          <div className="pproduct-info">
            <div className="pproduct-rating">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`star ${i < (product.rating || 5) ? "filled" : ""}`} />
              ))}
              <span className="prating-text">({product.rating || 5}.0)</span>
            </div>

            <Link href={`/products/${product.slug}`}>
              <h3 className="product-name">{product.name}</h3>
            </Link>

            <p className="product-category">{product.category}</p>

            <div className="pproduct-features">
              <span className="pfeature">✓ Organic Certified</span>
              <span className="pfeature">✓ Export Grade</span>
            </div>

          
          </div>
        </div>
      ))}
    </div>
  )
}
