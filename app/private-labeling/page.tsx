/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Package, CheckCircle, Star, } from "lucide-react"
import "../../styles/private-labeling-page.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState, useEffect } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { doc, getDoc } from "firebase/firestore"


interface ProductCategory {
  name: string
  items: string[]
  minOrder: string
  leadTime: string
}

interface ServiceData {
  title: string
  description: string
  features: string[]
}

interface PrivateLabelingData {
  heroTitle: string
  heroSubtitle: string
  servicesTitle: string
  servicesSubtitle: string
  categoriesTitle: string
  categoriesSubtitle: string
  services: ServiceData[]
}

export default function PrivateLabelingPage() {
  const [productCategories, setProductCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [privateLabelingData, setPrivateLabelingData] = useState<PrivateLabelingData | null>(null)
const [contentLoading, setContentLoading] = useState(true)

  const services = [
    {
   
      title: "Custom Branding",
      description: "Complete brand identity design including logos, packaging, and marketing materials",
      features: ["Logo Design", "Package Design", "Label Creation", "Brand Guidelines"],
    },
    {
    
      title: "Product Development",
      description: "Tailored product formulations and specifications to meet your market needs",
      features: ["Recipe Development", "Quality Testing", "Nutritional Analysis", "Shelf Life Testing"],
    },
    {
  
      title: "Quality Assurance",
      description: "Rigorous quality control processes ensuring consistent product excellence",
      features: ["ISO Standards", "HACCP Compliance", "Third-party Testing", "Batch Tracking"],
    },
    {
   
      title: "Supply Chain",
      description: "End-to-end supply chain management from sourcing to delivery",
      features: ["Raw Material Sourcing", "Production Planning", "Inventory Management", "Global Shipping"],
    },
  ]

  useEffect(() => {
    const fetchProductCategories = async () => {
      try {
        setLoading(true)
        const querySnapshot = await getDocs(collection(db, "products"))
        
        // Get all unique categories from products
        const categoriesMap = new Map<string, ProductCategory>()
        
        querySnapshot.forEach((doc) => {
          const productData = doc.data()
          const categoryName = productData.category || "Uncategorized"
          
          // If category doesn't exist in map, create it
          if (!categoriesMap.has(categoryName)) {
            categoriesMap.set(categoryName, {
              name: categoryName,
              items: [],
              minOrder: productData.moq || "Contact for details",
              leadTime: "3-6 weeks" // Default lead time
            })
          }
          
          // Add product name to category items
          const category = categoriesMap.get(categoryName)!
          if (productData.name && !category.items.includes(productData.name)) {
            category.items.push(productData.name)
          }
        })
        
        // Convert map to array and sort alphabetically
        const categoriesArray = Array.from(categoriesMap.values())
          .sort((a, b) => a.name.localeCompare(b.name))
        
        setProductCategories(categoriesArray)
      } catch (err) {
        console.error("Error fetching product categories:", err)
        setError("Failed to load product categories. Please try again later.")
        
        // Fallback to default categories if there's an error
        setProductCategories([
          {
            name: "Coconut Products",
            items: ["Coconut Oil", "Desiccated Coconut", "Coconut Milk Powder", "Virgin Coconut Oil"],
            minOrder: "1000 units",
            leadTime: "4-6 weeks",
          },
          {
            name: "Spices & Seasonings",
            items: ["Ceylon Cinnamon", "Black Pepper", "Cardamom", "Spice Blends"],
            minOrder: "500 kg",
            leadTime: "3-4 weeks",
          },
          {
            name: "Tropical Fruits",
            items: ["Dried Mango", "Pineapple Chunks", "Fruit Mixes", "Freeze-dried Fruits"],
            minOrder: "1000 units",
            leadTime: "2-3 weeks",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchProductCategories()
  }, [])

  useEffect(() => {
  const fetchPrivateLabelingData = async () => {
    try {
      setContentLoading(true)
      const docRef = doc(db, "privateLabeling", "content")
      const docSnapshot = await getDoc(docRef)
      
      if (docSnapshot.exists()) {
        setPrivateLabelingData(docSnapshot.data() as PrivateLabelingData)
      }
    } catch (err) {
      console.error("Error fetching private labeling data:", err)
    } finally {
      setContentLoading(false)
    }
  }

  fetchPrivateLabelingData()
}, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading product categories...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Try Again
            </button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header/>
      {/* Hero Section */}
      <section className="private-labeling-hero">
        <div className="hero-background">
          <Image
            src="/ctrees.jpg"
            alt="Private Labeling Services"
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
            <h1 className="hero-title">PRIVATE LABELING</h1>
            <p className="hero-subtitle">
              Transform your brand vision into premium Sri Lankan agricultural products with our comprehensive private
              labeling solutions
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
     <section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-green-900 mb-4">
        {privateLabelingData?.servicesTitle || "Our Services"}
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        {privateLabelingData?.servicesSubtitle || "Complete private labeling solutions from concept to delivery"}
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {(privateLabelingData?.services || services).map((service, index) => (
        <Card
          key={index}
          className="hover:shadow-lg transition-shadow duration-300 border-2 hover:border-amber-200 bg-white"
        >
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                {/* You can add icons here if needed */}
              </div>
            </div>
            <CardTitle className="text-xl text-gray-800">{service.title}</CardTitle>
            <CardDescription className="text-gray-600">{service.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-900 mb-4">  {privateLabelingData?.categoriesTitle || "Product Categories"}</h2>
            <p className="text-xl text-gray-600">
              {privateLabelingData?.categoriesSubtitle || "Wide range of premium Sri Lankan products available for private labeling"} 
            </p>
          </div>

          {productCategories.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Product Categories Available</h3>
              <p className="text-gray-500">Please add products to see available categories.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productCategories.map((category, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow duration-300 bg-white border-2 hover:border-green-300"
                >
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-800">{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-700 mb-2">Available Products:</h4>
                      <ul className="space-y-1">
                        {category.items.slice(0, 5).map((item, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-center">
                            <Star className="h-3 w-3 text-green-500 mr-2" />
                            {item}
                          </li>
                        ))}
                        {category.items.length > 5 && (
                          <li className="text-sm text-gray-500">
                            + {category.items.length - 5} more products...
                          </li>
                        )}
                      </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t">
                     
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer/>
    </div>
  )
}