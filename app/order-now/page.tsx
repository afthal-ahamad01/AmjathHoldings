"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Send, Plus, Trash2 } from "lucide-react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "@/styles/order-page.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

interface Product {
  id: string
  name: string
  category: string
  availableSizes?: Array<{ value: string; unit: string }>
}

interface SelectedProduct {
  productId: string
  name: string
  size?: { value: string; unit: string }
  quantity: number
  key: string // Unique key for each selection
}

interface FormData {
  name: string
  contactNo: string
  email: string
  company: string
  message: string
  selectedProducts: SelectedProduct[]
}
export default function OrderNowPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [formData, setFormData] = useState<FormData>({
    name: "",
    contactNo: "",
    email: "",
    company: "",
    message: "",
    selectedProducts: [],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loadingProducts, setLoadingProducts] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"))
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Product[]
        setProducts(productsData)
        
        // Check for preselected product from product details page
        const preselectedProduct = sessionStorage.getItem('selectedProduct')
        if (preselectedProduct) {
          const { id, name, availableSizes } = JSON.parse(preselectedProduct)
          const fullProduct = productsData.find(p => p.id === id)
          
          if (fullProduct) {
            setFormData(prev => ({
              ...prev,
              selectedProducts: [
                {
                  productId: id,
                  name,
                  size: availableSizes?.[0],
                  quantity: 1,
                  key: `${id}-${Date.now()}`
                }
              ]
            }))
          }
          
          // Clear the stored selection
          sessionStorage.removeItem('selectedProduct')
        }
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoadingProducts(false)
      }
    }

    fetchProducts()
  }, [])
  
  const handleInputChange = (field: keyof Omit<FormData, 'selectedProducts'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleProductToggle = (product: Product) => {
    setFormData(prev => {
      const existingSelections = prev.selectedProducts.filter(p => p.productId === product.id)
      
      if (existingSelections.length > 0) {
        // Remove all selections for this product
        return {
          ...prev,
          selectedProducts: prev.selectedProducts.filter(p => p.productId !== product.id)
        }
      } else {
        // Add initial selection
        return {
          ...prev,
          selectedProducts: [
            ...prev.selectedProducts,
            {
              productId: product.id,
              name: product.name,
              size: product.availableSizes?.[0],
              quantity: 1,
              key: `${product.id}-${Date.now()}` // Unique key
            }
          ]
        }
      }
    })
  }

  const addProductVariant = (product: Product) => {
    setFormData(prev => ({
      ...prev,
      selectedProducts: [
        ...prev.selectedProducts,
        {
          productId: product.id,
          name: product.name,
          size: product.availableSizes?.[0],
          quantity: 1,
          key: `${product.id}-${Date.now()}` // Unique key
        }
      ]
    }))
  }

  const removeProductVariant = (key: string) => {
    setFormData(prev => ({
      ...prev,
      selectedProducts: prev.selectedProducts.filter(p => p.key !== key)
    }))
  }

  const handleSizeChange = (key: string, size: { value: string; unit: string }) => {
    setFormData(prev => ({
      ...prev,
      selectedProducts: prev.selectedProducts.map(p => 
        p.key === key ? { ...p, size } : p
      )
    }))
  }

  const handleQuantityChange = (key: string, quantity: number) => {
    setFormData(prev => ({
      ...prev,
      selectedProducts: prev.selectedProducts.map(p => 
        p.key === key ? { ...p, quantity } : p
      )
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Format the message for WhatsApp
      const whatsappMessage = formatWhatsAppMessage(formData);
      
      // Encode the message for URL
      const encodedMessage = encodeURIComponent(whatsappMessage);
      
      // Replace with your actual WhatsApp number (with country code, remove +)
      const whatsappNumber = '94704196549';
      
      // Open WhatsApp with the pre-filled message
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
      
      // Reset form after submission
      setFormData({
        name: "",
        contactNo: "",
        email: "",
        company: "",
        message: "",
        selectedProducts: [],
      });
      
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatWhatsAppMessage = (formData: FormData) => {
    const { name, contactNo, email, company, message, selectedProducts } = formData;
    
    let productsText = '';
    if (selectedProducts.length > 0) {
      // Group by product name
      const productGroups: Record<string, SelectedProduct[]> = {};
      
      selectedProducts.forEach(product => {
        if (!productGroups[product.name]) {
          productGroups[product.name] = [];
        }
        productGroups[product.name].push(product);
      });
      
      productsText = '\n\n*Selected Products:*\n';
      productsText += Object.entries(productGroups).map(([name, variants]) => {
        const variantText = variants.map(variant => {
          return `  - ${variant.size ? `Size: ${variant.size.value}${variant.size.unit}` : ''} - Qty: ${variant.quantity}`;
        }).join('\n');
        return `- ${name}\n${variantText}`;
      }).join('\n');
    }
    
    return `*New Order Inquiry*\n\n` +
           `*Name:* ${name}\n` +
           `*Contact No:* ${contactNo}\n` +
           `*Email:* ${email}\n` +
           `*Company:* ${company || 'N/A'}\n` +
           `*Message:* ${message || 'No additional message'}${productsText}`;
  };

  // Group products by category
  const productCategories = Array.from(new Set(products.map(p => p.category)))
    .filter(category => category)
    .map(category => ({
      name: category,
      products: products.filter(p => p.category === category)
    }))

  return (
    <div className="order-page">
      <Header/>
      <section className="order-hero">
        <div className="hero-background">
          <Image
            src="/ctrees.jpg"
            alt="Coconut Plantation"
            fill
            className="hero-bg-image"
            priority
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <Link href="/" className="back-link">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
            <h1 className="hero-title">ORDER NOW</h1>
            <p className="hero-subtitle">
              Do you have a question about our products? Looking for detailed product information? Or are you
              dissatisfied with the quality of a product you purchased?
            </p>
          </div>

          <div className="hero-image-container">
            <div className="hero-circle">
              <Image
                src="/cocunut.jpeg"
                alt="Premium Product Collection"
                fill
                className="hero-product-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="order-form-section">
        <div className="container">
          <Card className="order-form-card">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="order-form">
                <div className="form-row">
                  <div className="form-group">
                    <Label htmlFor="name" className="form-label">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="contactNo" className="form-label">
                      Contact No *
                    </Label>
                    <Input
                      id="contactNo"
                      type="tel"
                      value={formData.contactNo}
                      onChange={(e) => handleInputChange("contactNo", e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <Label htmlFor="email" className="form-label">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="company" className="form-label">
                      Company
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="product-categories">
                  <h3 className="categories-title">Select Products</h3>
                  
                  {loadingProducts ? (
                    <div className="loading-products">
                      <div className="spinner"></div>
                      <p>Loading products...</p>
                    </div>
                  ) : (
                    <div className="categories-grid">
                      {productCategories.map(category => (
                        <div key={category.name} className="category-section">
                          <h4 className="category-name">{category.name}</h4>
                          <div className="products-list">
                            {category.products.map(product => {
                              const productSelections = formData.selectedProducts.filter(
                                p => p.productId === product.id
                              )
                              const isSelected = productSelections.length > 0
                              
                              return (
                                <div key={product.id} className="product-item">
                                  <div className="product-selection">
                                    <Checkbox
                                      id={product.id}
                                      checked={isSelected}
                                      onCheckedChange={() => handleProductToggle(product)}
                                      className="product-checkbox"
                                    />
                                    <Label htmlFor={product.id} className="product-label">
                                      {product.name}
                                    </Label>
                                    {isSelected && (
                                      <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="ml-2 add-more-button"
                                        onClick={() => addProductVariant(product)}
                                      >
                                        <Plus className="w-4 h-4 mr-1" />
                                        Add more
                                      </Button>
                                    )}
                                  </div>

                                  {isSelected && (
                                    <div className="product-variants">
                                      {productSelections.map((selection) => (
                                        <div key={selection.key} className="product-details">
                                          <div className="variant-actions">
                                            <Button
                                              type="button"
                                              variant="ghost"
                                              size="sm"
                                              className="remove-variant-button"
                                              onClick={() => removeProductVariant(selection.key)}
                                            >
                                              <Trash2 className="w-4 h-4" />
                                            </Button>
                                          </div>
                                          
                                          {product.availableSizes && product.availableSizes.length > 0 && (
                                            <div className="size-selection">
                                              <Label className="detail-label">Size:</Label>
                                              <select
                                                value={selection.size ? 
                                                  `${selection.size.value}|${selection.size.unit}` : ''
                                                }
                                                onChange={(e) => {
                                                  const [value, unit] = e.target.value.split('|')
                                                  if (value && unit) {
                                                    handleSizeChange(selection.key, { value, unit })
                                                  }
                                                }}
                                                className="size-select"
                                              >
                                                {product.availableSizes.map((size, i) => (
                                                  <option 
                                                    key={i} 
                                                    value={`${size.value}|${size.unit}`}
                                                  >
                                                    {size.value} {size.unit}
                                                  </option>
                                                ))}
                                              </select>
                                            </div>
                                          )}

                                          <div className="quantity-selection">
                                            <Label className="detail-label">Quantity:</Label>
                                            <Input
                                              type="number"
                                              min="1"
                                              value={selection.quantity}
                                              onChange={(e) => 
                                                handleQuantityChange(selection.key, parseInt(e.target.value) || 1)
                                              }
                                              className="quantity-input"
                                            />
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <Label htmlFor="message" className="form-label">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    className="form-textarea"
                    rows={4}
                    placeholder="Please provide any additional details about your requirements, quantities, delivery preferences, etc."
                  />
                </div>

                <div className="form-submit">
                  <Button type="submit" disabled={isSubmitting} className="submit-button">
                    {isSubmitting ? (
                      <>
                        <div className="spinner"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Submit Order Inquiry
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer/>
    </div>
  )
}