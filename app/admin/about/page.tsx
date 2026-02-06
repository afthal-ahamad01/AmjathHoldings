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
import { ArrowLeft, Save, Eye } from "lucide-react"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../../../styles/admin/admin-about.css"

interface ValueItem {
  title: string
  description: string
}

interface AboutContent {
  mission: {
    title: string
    content: string
  }
  vision: {
    title: string
    content: string
  }
  values: {
    title: string
    items: ValueItem[]
  }
}

// Default values structure
const defaultAboutContent: AboutContent = {
  mission: {
    title: "Our Mission",
    content: "To provide the finest quality Sri Lankan agricultural products to customers worldwide while supporting local farmers and sustainable farming practices."
  },
  vision: {
    title: "Our Vision",
    content: "To be the leading exporter of premium Sri Lankan agricultural products, recognized globally for quality, sustainability, and innovation."
  },
  values: {
    title: "Our Values",
    items: [
      {
        title: "Quality",
        description: "We ensure that only the best products reach our customers, maintaining strict quality control throughout our supply chain."
      },
      {
        title: "Integrity",
        description: "We conduct our business with honesty and transparency, building trust with our partners and customers."
      },
      {
        title: "Sustainability",
        description: "We are committed to environmentally friendly farming practices that preserve natural resources for future generations."
      },
      {
        title: "Community",
        description: "We support local farmers and contribute to the development of rural communities across Sri Lanka."
      }
    ]
  }
}

export default function AdminAboutPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent)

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
      const docRef = doc(db, "about", "content")
      const docSnapshot = await getDoc(docRef)
      
      if (docSnapshot.exists()) {
        const data = docSnapshot.data() as Partial<AboutContent>
        
        // Merge with default values to ensure all properties exist
        const mergedData: AboutContent = {
          mission: {
            ...defaultAboutContent.mission,
            ...data.mission
          },
          vision: {
            ...defaultAboutContent.vision,
            ...data.vision
          },
          values: {
            title: data.values?.title || defaultAboutContent.values.title,
            items: data.values?.items && Array.isArray(data.values.items) 
              ? data.values.items 
              : defaultAboutContent.values.items
          }
        }
        
        setAboutContent(mergedData)
      }
    } catch (error) {
      console.error("Error loading about data:", error)
      toast({
        title: "Error",
        description: "Failed to load about page data.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
  setIsSaving(true)

  try {
    const docRef = doc(db, "about", "content")
    
    // Prepare the data in the correct structure
    const dataToSave = {
      mission: aboutContent.mission,
      vision: aboutContent.vision,
      values: {
        title: aboutContent.values.title, // Make sure this exists
        items: aboutContent.values.items // This should be your values array
      }
    }
    
    await setDoc(docRef, dataToSave)

    toast({
      title: "Changes saved",
      description: "About page content has been updated successfully.",
    })
  } catch (error) {
    console.error("Error saving about data:", error)
    toast({
      title: "Error",
      description: "Failed to save changes. Please try again.",
      variant: "destructive",
    })
  } finally {
    setIsSaving(false)
  }
}

  const handleContentUpdate = (section: keyof AboutContent, field: 'title' | 'content', value: string) => {
    setAboutContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }))
  }

  // const handleValueUpdate = (index: number, field: keyof ValueItem, value: string) => {
  //   setAboutContent(prev => ({
  //     ...prev,
  //     values: {
  //       ...prev.values,
  //       items: prev.values.items.map((item, i) => 
  //         i === index ? { ...item, [field]: value } : item
  //       )
  //     }
  //   }))
  // }

  // const addValue = () => {
  //   setAboutContent(prev => ({
  //     ...prev,
  //     values: {
  //       ...prev.values,
  //       items: [
  //         ...prev.values.items,
  //         { title: "New Value", description: "Value description" }
  //       ]
  //     }
  //   }))
  // }

  // const removeValue = (index: number) => {
  //   if (aboutContent.values.items.length <= 1) {
  //     toast({
  //       title: "Cannot remove",
  //       description: "At least one value is required.",
  //       variant: "destructive",
  //     })
  //     return
  //   }

  //   setAboutContent(prev => ({
  //     ...prev,
  //     values: {
  //       ...prev.values,
  //       items: prev.values.items.filter((_, i) => i !== index)
  //     }
  //   }))
  // }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading about page...</p>
      </div>
    )
  }

  // Safely access values.items
  // const valuesItems = aboutContent.values?.items || []

  return (
    <div className="admin-about">
      {/* Header */}
      <div className="about-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="page-title">About Page Management</h1>
            <p className="page-subtitle">Manage your company is mission, vision, and values</p>
          </div>
        </div>
        <div className="header-actions">
          <Button 
            variant="outline" 
            className="preview-btn bg-transparent"
            onClick={() => window.open('/about', '_blank')}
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
        <div className="about-grid">
          {/* Mission Card */}
          <Card className="about-card">
            <div className="card-header">
              <h3 className="card-title">Mission</h3>
              <p className="card-description">Your company is purpose and goals</p>
            </div>
            <div className="card-content">
              <div className="aaform-group">
                <Label htmlFor="mission-title">Title</Label>
                <Input
                  id="mission-title"
                  value={aboutContent.mission.title}
                  onChange={(e) => handleContentUpdate('mission', 'title', e.target.value)}
                  placeholder="Mission title"
                  className="about-input"
                />
              </div>
              <div className="aaform-group">
                <Label htmlFor="mission-content">Content</Label>
                <Textarea
                  id="mission-content"
                  value={aboutContent.mission.content}
                  onChange={(e) => handleContentUpdate('mission', 'content', e.target.value)}
                  placeholder="Describe your company's mission"
                  rows={6}
                  className="about-textarea"
                />
              </div>
            </div>
          </Card>

          {/* Vision Card */}
          <Card className="about-card">
            <div className="card-header">
              <h3 className="card-title">Vision</h3>
              <p className="card-description">Your company is future aspirations</p>
            </div>
            <div className="card-content">
              <div className="aaform-group">
                <Label htmlFor="vision-title">Title</Label>
                <Input
                  id="vision-title"
                  value={aboutContent.vision.title}
                  onChange={(e) => handleContentUpdate('vision', 'title', e.target.value)}
                  placeholder="Vision title"
                  className="about-input"
                />
              </div>
              <div className="aaform-group">
                <Label htmlFor="vision-content">Content</Label>
                <Textarea
                  id="vision-content"
                  value={aboutContent.vision.content}
                  onChange={(e) => handleContentUpdate('vision', 'content', e.target.value)}
                  placeholder="Describe your company's vision"
                  rows={6}
                  className="about-textarea"
                />
              </div>
            </div>
          </Card>

          {/* Values Card */}
          {/* <Card className="about-card values-card">
            <div className="card-header">
              <h3 className="card-title">Values</h3>
              <p className="card-description">Your company is core principles</p>
            </div>
            <div className="card-content">
              <div className="aaform-group">
                <Label htmlFor="values-title">Section Title</Label>
                <Input
                  id="values-title"
                  value={aboutContent.values.title}
                  onChange={(e) => handleContentUpdate('values', 'title', e.target.value)}
                  placeholder="Values section title"
                  className="about-input"
                />
              </div>
              
              <div className="values-list">
                <Label>Values Items</Label>
                {valuesItems.map((value, index) => (
                  <div key={index} className="value-item">
                    <div className="value-item-header">
                      <h4 className="value-item-title">Value #{index + 1}</h4>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeValue(index)}
                        className="remove-value-btn"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="aaform-group">
                      <Label htmlFor={`value-title-${index}`}>Title</Label>
                      <Input
                        id={`value-title-${index}`}
                        value={value.title}
                        onChange={(e) => handleValueUpdate(index, 'title', e.target.value)}
                        placeholder="Value title"
                        className="about-input"
                      />
                    </div>
                    <div className="aaform-group">
                      <Label htmlFor={`value-description-${index}`}>Description</Label>
                      <Textarea
                        id={`value-description-${index}`}
                        value={value.description}
                        onChange={(e) => handleValueUpdate(index, 'description', e.target.value)}
                        placeholder="Value description"
                        rows={3}
                        className="about-textarea"
                      />
                    </div>
                  </div>
                ))}
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={addValue}
                  className="add-value-btn"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Value
                </Button>
              </div>
            </div>
          </Card> */}
        </div>

        {/* Instructions */}
        <Card className="instructions-card">
          <div className="card-header">
            <h3 className="card-title">Instructions</h3>
          </div>
          <div className="card-content">
            <ul className="instructions-list">
              <li>Update the title and content for each section as needed</li>
              <li>For values, you can add multiple value items with titles and descriptions</li>
              <li>Use the Add Value button to create new value items</li>
              <li>Click Save Changes to update the live about page</li>
              <li>Use Preview to see how the page will look to visitors</li>
              <li>Changes will be reflected immediately after saving</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  )
}