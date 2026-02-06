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
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../../../styles/admin/about-section.css"

interface AboutSectionData {
  title: string
  subtitle: string
  description1: string
  description2: string
  benefits: string[]
}

export default function AdminAboutSectionPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [aboutData, setAboutData] = useState<AboutSectionData>({
    title: "Sri Lankas Premier Exporter of Fresh Produce",
    subtitle: "ABOUT ALWIS AGRO",
    description1: "Alwis Agro Exports (Pvt) Ltd is a leading exporter of fresh fruits and vegetables from Sri Lanka. Established with a vision to bring the finest Sri Lankan agricultural products to the global market, we have built a reputation for quality, reliability, and excellence.",
    description2: "Our products are sourced directly from farmers across Sri Lanka, ensuring the freshest produce while supporting local communities and promoting sustainable farming practices.",
    benefits: [
      "Premium Quality Products",
      "Direct from Sri Lankan Farms",
      "Sustainable Farming Practices",
      "Global Export Standards",
      "Reliable Shipping & Logistics"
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

    loadAboutData()
  }, [router])

  const loadAboutData = async () => {
    try {
      const docRef = doc(db, "homeAbout", "content")
      const docSnapshot = await getDoc(docRef)
      
      if (docSnapshot.exists()) {
        const data = docSnapshot.data() as AboutSectionData
        setAboutData(data)
      }
    } catch (error) {
      console.error("Error loading about section data:", error)
      toast({
        title: "Error",
        description: "Failed to load about section content.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const docRef = doc(db, "homeAbout", "content")
      await setDoc(docRef, aboutData)

      toast({
        title: "Changes saved",
        description: "About section content has been updated successfully.",
      })
    } catch (error) {
      console.error("Error saving about section data:", error)
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleInputChange = (field: keyof AboutSectionData, value: string) => {
    setAboutData(prev => ({ ...prev, [field]: value }))
  }

  const handleBenefitChange = (index: number, value: string) => {
    setAboutData(prev => ({
      ...prev,
      benefits: prev.benefits.map((benefit, i) => i === index ? value : benefit)
    }))
  }

  const addBenefit = () => {
    setAboutData(prev => ({
      ...prev,
      benefits: [...prev.benefits, "New Benefit"]
    }))
  }

  const removeBenefit = (index: number) => {
    if (aboutData.benefits.length <= 1) {
      toast({
        title: "Cannot remove",
        description: "At least one benefit is required.",
        variant: "destructive",
      })
      return
    }

    setAboutData(prev => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index)
    }))
  }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading about section content...</p>
      </div>
    )
  }

  return (
    <div className="admin-about-section">
      {/* Header */}
      <div className="about-section-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="aspage-title">About Section Management</h1>
            <p className="aspage-subtitle">Manage the about section on the home page</p>
          </div>
        </div>
        <div className="header-actions">
        
          <Button onClick={handleSave} disabled={isSaving} className="save-btn">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="content-container">
        <Card className="about-section-card">
          <div className="card-header">
            <h3 className="card-title">About Section Content</h3>
            <p className="card-description">Update the text content for the about section</p>
          </div>
          <div className="acard-content">
            <div className="aform-group">
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                id="subtitle"
                value={aboutData.subtitle}
                onChange={(e) => handleInputChange('subtitle', e.target.value)}
                placeholder="Section subtitle"
              />
            </div>

            <div className="aform-group">
              <Label htmlFor="title">Main Title</Label>
              <Input
                id="title"
                value={aboutData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Main title"
              />
            </div>

            <div className="aform-group">
              <Label htmlFor="description1">First Paragraph</Label>
              <Textarea
                id="description1"
                value={aboutData.description1}
                onChange={(e) => handleInputChange('description1', e.target.value)}
                rows={4}
                placeholder="First description paragraph"
              />
            </div>

            <div className="aform-group">
              <Label htmlFor="description2">Second Paragraph</Label>
              <Textarea
                id="description2"
                value={aboutData.description2}
                onChange={(e) => handleInputChange('description2', e.target.value)}
                rows={4}
                placeholder="Second description paragraph"
              />
            </div>

            <div className="aform-group">
              <Label>Benefits List</Label>
              <div className="benefits-list">
                {aboutData.benefits.map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <Input
                      value={benefit}
                      onChange={(e) => handleBenefitChange(index, e.target.value)}
                      placeholder="Benefit description"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeBenefit(index)}
                      className="remove-benefit-btn"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={addBenefit}
                  className="add-benefit-btn"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Benefit
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}