/* eslint-disable react-hooks/exhaustive-deps */
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save, Eye, Plus, Trash2, X } from "lucide-react"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../../../styles/admin/admin-private-labeling.css"

interface Service {
  title: string
  description: string
  features: string[]
}

interface PrivateLabelingContent {
  heroTitle: string
  heroSubtitle: string
  servicesTitle: string
  servicesSubtitle: string
  categoriesTitle: string
  categoriesSubtitle: string
  services: Service[]
}

export default function AdminPrivateLabelingPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [content, setContent] = useState<PrivateLabelingContent>({
    heroTitle: "PRIVATE LABELING",
    heroSubtitle: "Transform your brand vision into premium Sri Lankan agricultural products with our comprehensive private labeling solutions",
    servicesTitle: "Our Services",
    servicesSubtitle: "Complete private labeling solutions from concept to delivery",
    categoriesTitle: "Product Categories",
    categoriesSubtitle: "Wide range of premium Sri Lankan products available for private labeling",
    services: [
      {
        title: "Custom Branding",
        description: "Complete brand identity design including logos, packaging, and marketing materials",
        features: ["Logo Design", "Package Design", "Label Creation", "Brand Guidelines"]
      },
      {
        title: "Product Development",
        description: "Tailored product formulations and specifications to meet your market needs",
        features: ["Recipe Development", "Quality Testing", "Nutritional Analysis", "Shelf Life Testing"]
      },
      {
        title: "Quality Assurance",
        description: "Rigorous quality control processes ensuring consistent product excellence",
        features: ["ISO Standards", "HACCP Compliance", "Third-party Testing", "Batch Tracking"]
      },
      {
        title: "Supply Chain",
        description: "End-to-end supply chain management from sourcing to delivery",
        features: ["Raw Material Sourcing", "Production Planning", "Inventory Management", "Global Shipping"]
      }
    ]
  })

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("adminToken")
    if (!token) {
      router.push("/admin/login")
      return
    }

    loadPrivateLabelingData()
  }, [router])

  const loadPrivateLabelingData = async () => {
    try {
      const docRef = doc(db, "privateLabeling", "content")
      const docSnapshot = await getDoc(docRef)
      
      if (docSnapshot.exists()) {
        const data = docSnapshot.data() as PrivateLabelingContent
        setContent(data)
      }
    } catch (error) {
      console.error("Error loading private labeling data:", error)
      toast({
        title: "Error",
        description: "Failed to load private labeling data.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const docRef = doc(db, "privateLabeling", "content")
      await setDoc(docRef, content)

      toast({
        title: "Changes saved",
        description: "Private labeling content has been updated successfully.",
      })
    } catch (error) {
      console.error("Error saving private labeling data:", error)
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleServiceUpdate = (index: number, field: keyof Service, value: string | string[]) => {
    setContent(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === index ? { ...service, [field]: value } : service
      )
    }))
  }

  const handleFeatureUpdate = (serviceIndex: number, featureIndex: number, value: string) => {
    setContent(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === serviceIndex ? {
          ...service,
          features: service.features.map((feature, j) => 
            j === featureIndex ? value : feature
          )
        } : service
      )
    }))
  }

  const addFeature = (serviceIndex: number) => {
    setContent(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === serviceIndex ? {
          ...service,
          features: [...service.features, "New Feature"]
        } : service
      )
    }))
  }

  const removeFeature = (serviceIndex: number, featureIndex: number) => {
    setContent(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === serviceIndex ? {
          ...service,
          features: service.features.filter((_, j) => j !== featureIndex)
        } : service
      )
    }))
  }

  const addService = () => {
    setContent(prev => ({
      ...prev,
      services: [
        ...prev.services,
        {
          title: "New Service",
          description: "Service description",
          features: ["Feature 1", "Feature 2"]
        }
      ]
    }))
  }

  const removeService = (index: number) => {
    if (content.services.length <= 1) {
      toast({
        title: "Cannot remove",
        description: "At least one service is required.",
        variant: "destructive",
      })
      return
    }

    setContent(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }))
  }

  const handleTextUpdate = (field: keyof Omit<PrivateLabelingContent, 'services'>, value: string) => {
    setContent(prev => ({ ...prev, [field]: value }))
  }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading private labeling page...</p>
      </div>
    )
  }

  return (
    <div className="admin-private-labeling">
      {/* Header */}
      <div className="private-labeling-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="page-title">Private Labeling Management</h1>
            <p className="page-subtitle">Manage your private labeling page content</p>
          </div>
        </div>
        <div className="header-actions">
          <Button 
            variant="outline" 
            className="preview-btn bg-transparent"
            onClick={() => window.open('/private-labeling', '_blank')}
          >
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="save-btn">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="content-container">
        {/* Hero Section */}
        {/* <Card className="section-card">
          <div className="card-header">
            <h3 className="card-title">Hero Section</h3>
            <p className="card-description">Main banner content</p>
          </div>
          <div className="card-content">
            <div className="form-group">
              <Label htmlFor="hero-title">Hero Title</Label>
              <Input
                id="hero-title"
                value={content.heroTitle}
                onChange={(e) => handleTextUpdate('heroTitle', e.target.value)}
                className="admin-input"
              />
            </div>
            <div className="form-group">
              <Label htmlFor="hero-subtitle">Hero Subtitle</Label>
              <Textarea
                id="hero-subtitle"
                value={content.heroSubtitle}
                onChange={(e) => handleTextUpdate('heroSubtitle', e.target.value)}
                rows={3}
                className="admin-textarea"
              />
            </div>
          </div>
        </Card> */}

        {/* Services Header */}
        <Card className="section-card">
          <div className="card-header">
            <h3 className="card-title">Services Header</h3>
            <p className="card-description">Services section titles</p>
          </div>
          <div className="card-content">
            <div className="form-group">
              <Label htmlFor="services-title">Services Title</Label>
              <Input
                id="services-title"
                value={content.servicesTitle}
                onChange={(e) => handleTextUpdate('servicesTitle', e.target.value)}
                className="admin-input"
              />
            </div>
            <div className="form-group">
              <Label htmlFor="services-subtitle">Services Subtitle</Label>
              <Textarea
                id="services-subtitle"
                value={content.servicesSubtitle}
                onChange={(e) => handleTextUpdate('servicesSubtitle', e.target.value)}
                rows={2}
                className="admin-textarea"
              />
            </div>
          </div>
        </Card>

        {/* Categories Header */}
        <Card className="section-card">
          <div className="card-header">
            <h3 className="card-title">Categories Header</h3>
            <p className="card-description">Categories section titles</p>
          </div>
          <div className="card-content">
            <div className="form-group">
              <Label htmlFor="categories-title">Categories Title</Label>
              <Input
                id="categories-title"
                value={content.categoriesTitle}
                onChange={(e) => handleTextUpdate('categoriesTitle', e.target.value)}
                className="admin-input"
              />
            </div>
            <div className="form-group">
              <Label htmlFor="categories-subtitle">Categories Subtitle</Label>
              <Textarea
                id="categories-subtitle"
                value={content.categoriesSubtitle}
                onChange={(e) => handleTextUpdate('categoriesSubtitle', e.target.value)}
                rows={2}
                className="admin-textarea"
              />
            </div>
          </div>
        </Card>

        {/* Services */}
        <Card className="section-card">
          <div className="card-header">
            <h3 className="card-title">Services</h3>
            <p className="card-description">Manage your service offerings</p>
          </div>
          <div className="card-content">
            {content.services.map((service, serviceIndex) => (
              <div key={serviceIndex} className="service-item">
                <div className="service-header">
                  <h4 className="service-title">Service #{serviceIndex + 1}</h4>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeService(serviceIndex)}
                    className="remove-service-btn"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="form-group">
                  <Label htmlFor={`service-title-${serviceIndex}`}>Service Title</Label>
                  <Input
                    id={`service-title-${serviceIndex}`}
                    value={service.title}
                    onChange={(e) => handleServiceUpdate(serviceIndex, 'title', e.target.value)}
                    className="admin-input"
                  />
                </div>

                <div className="form-group">
                  <Label htmlFor={`service-description-${serviceIndex}`}>Service Description</Label>
                  <Textarea
                    id={`service-description-${serviceIndex}`}
                    value={service.description}
                    onChange={(e) => handleServiceUpdate(serviceIndex, 'description', e.target.value)}
                    rows={3}
                    className="admin-textarea"
                  />
                </div>

                <div className="form-group">
                  <Label>Features</Label>
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="feature-input-group">
                      <Input
                        value={feature}
                        onChange={(e) => handleFeatureUpdate(serviceIndex, featureIndex, e.target.value)}
                        className="admin-input"
                        placeholder="Feature description"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeFeature(serviceIndex, featureIndex)}
                        className="remove-feature-btn"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => addFeature(serviceIndex)}
                    className="add-feature-btn"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Feature
                  </Button>
                </div>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={addService}
              className="add-service-btn"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}