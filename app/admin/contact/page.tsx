/* eslint-disable react-hooks/exhaustive-deps */
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save, Eye, MapPin, Phone, Mail, Clock } from "lucide-react"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../../../styles/admin/admin-contact.css"

interface ContactInfo {
  address: string
  phone: string
  email: string
  hours: string
  wholesaleEmail: string
  mapEmbedUrl?: string
}

export default function AdminContactPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: "",
    phone: "",
    email: "",
    hours: "",
    wholesaleEmail: "",
    mapEmbedUrl: ""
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

    loadContactInfo()
  }, [router])

  const loadContactInfo = async () => {
    try {
      const docRef = doc(db, "contact", "info")
      const docSnapshot = await getDoc(docRef)
      
      if (docSnapshot.exists()) {
        const data = docSnapshot.data() as ContactInfo
        setContactInfo(data)
      } else {
        // Initialize with default contact info if none exist
        const defaultContactInfo: ContactInfo = {
          address: "123 Coconut Lane, Colombo, Sri Lanka",
          phone: "+94 11 234 5678",
          email: "info@alwisagro.com",
          hours: "Monday - Friday: 8:00 AM - 5:00 PM\nSaturday: 9:00 AM - 1:00 PM\nSunday: Closed",
          wholesaleEmail: "wholesale@alwisagro.com",
          mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.79851175763!2d79.861775415326!3d6.927369295003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTUnMzguNSJOIDc5wrA1MiczOC42IkU!5e0!3m2!1sen!2slk!4v1644567890123!5m2!1sen!2slk"
        }
        setContactInfo(defaultContactInfo)
        
        // Create the initial document
        await setDoc(docRef, defaultContactInfo)
      }
    } catch (error) {
      console.error("Error loading contact info:", error)
      toast({
        title: "Error",
        description: "Failed to load contact information.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const docRef = doc(db, "contact", "info")
      
      await setDoc(docRef, {
        ...contactInfo,
        updatedAt: new Date()
      })

      toast({
        title: "Changes saved",
        description: "Contact information has been updated successfully.",
      })
    } catch (error) {
      console.error("Error saving contact info:", error)
      toast({
        title: "Error",
        description: "Failed to save contact information. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleInputChange = (field: keyof ContactInfo, value: string) => {
    setContactInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading contact information...</p>
      </div>
    )
  }

  return (
    <div className="admin-contact">
      {/* Header */}
      <div className="contact-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="page-title">Contact Information Management</h1>
            <p className="page-subtitle">Manage your company contact details and information</p>
          </div>
        </div>
        <div className="header-actions">
          <Button 
            variant="outline" 
            className="preview-btn bg-transparent"
            onClick={() => window.open('/contact', '_blank')}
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
        <div className="contact-grid">
          {/* Contact Information Form */}
          <Card className="contact-form-card">
            <div className="card-header">
              <h3 className="card-title">Contact Information</h3>
              <p className="card-description">
                Update your company contact details that will be displayed on the contact page.
              </p>
            </div>

            <div className="card-content">
              <div className="form-grid">
                {/* Address */}
                <div className="form-group">
                  <Label htmlFor="address" className="form-label">
                    <MapPin className="w-4 h-4 mr-2" />
                    Address
                  </Label>
                  <Textarea
                    id="address"
                    value={contactInfo.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter company address"
                    rows={3}
                    className="contact-textarea"
                  />
                </div>

                {/* Phone */}
                <div className="form-group">
                  <Label htmlFor="phone" className="form-label">
                    <Phone className="w-4 h-4 mr-2" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="Enter phone number"
                    className="contact-input"
                  />
                </div>

                {/* Email */}
                <div className="form-group">
                  <Label htmlFor="email" className="form-label">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter email address"
                    className="contact-input"
                  />
                </div>

                {/* Wholesale Email */}
                <div className="form-group">
                  <Label htmlFor="wholesaleEmail" className="form-label">
                    <Mail className="w-4 h-4 mr-2" />
                    Wholesale Email
                  </Label>
                  <Input
                    id="wholesaleEmail"
                    type="email"
                    value={contactInfo.wholesaleEmail}
                    onChange={(e) => handleInputChange("wholesaleEmail", e.target.value)}
                    placeholder="Enter wholesale email"
                    className="contact-input"
                  />
                </div>

                {/* Business Hours */}
                <div className="form-group">
                  <Label htmlFor="hours" className="form-label">
                    <Clock className="w-4 h-4 mr-2" />
                    Business Hours
                  </Label>
                  <Textarea
                    id="hours"
                    value={contactInfo.hours}
                    onChange={(e) => handleInputChange("hours", e.target.value)}
                    placeholder="Enter business hours (use new lines for formatting)"
                    rows={4}
                    className="contact-textarea"
                  />
                </div>

                {/* Google Maps Embed URL */}
                <div className="form-group">
                  <Label htmlFor="mapEmbedUrl" className="form-label">
                    <MapPin className="w-4 h-4 mr-2" />
                    Google Maps Embed URL
                  </Label>
                  <Textarea
                    id="mapEmbedUrl"
                    value={contactInfo.mapEmbedUrl}
                    onChange={(e) => handleInputChange("mapEmbedUrl", e.target.value)}
                    placeholder="Enter Google Maps embed URL"
                    rows={3}
                    className="contact-textarea"
                  />
                  <p className="help-text">
                    Get the embed URL from Google Maps by clicking Share → Embed a map
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Preview */}
          <Card className="preview-card">
            <div className="card-header">
              <h3 className="card-title">Live Preview</h3>
              <p className="card-description">
                This is how your contact information will appear on the website.
              </p>
            </div>

            <div className="card-content">
              <div className="preview-content">
                <h4 className="preview-title">Contact Information</h4>
                
                <div className="preview-item">
                  <MapPin className="w-5 h-5 text-green-600" />
                  <div>
                    <h5 className="preview-label">Address</h5>
                    <p className="preview-value">{contactInfo.address || "Not set"}</p>
                  </div>
                </div>

                <div className="preview-item">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <h5 className="preview-label">Phone</h5>
                    <p className="preview-value">{contactInfo.phone || "Not set"}</p>
                  </div>
                </div>

                <div className="preview-item">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <h5 className="preview-label">Email</h5>
                    <p className="preview-value">{contactInfo.email || "Not set"}</p>
                  </div>
                </div>

                <div className="preview-item">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <h5 className="preview-label">Wholesale Email</h5>
                    <p className="preview-value">{contactInfo.wholesaleEmail || "Not set"}</p>
                  </div>
                </div>

                <div className="preview-item">
                  <Clock className="w-5 h-5 text-green-600" />
                  <div>
                    <h5 className="preview-label">Business Hours</h5>
                    <div className="preview-value">
                      {contactInfo.hours ? (
                        contactInfo.hours.split('\n').map((line, index) => (
                          <p key={index}>{line}</p>
                        ))
                      ) : (
                        "Not set"
                      )}
                    </div>
                  </div>
                </div>

                {contactInfo.mapEmbedUrl && (
                  <div className="preview-item">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <div>
                      <h5 className="preview-label">Location Map</h5>
                      <div className="preview-map">
                        <iframe
                          src={contactInfo.mapEmbedUrl}
                          width="100%"
                          height="200"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="instructions-card">
          <div className="card-header">
            <h3 className="card-title">Instructions</h3>
          </div>
          <div className="card-content">
            <ul className="instructions-list">
              <li>Update all contact information fields as needed</li>
              <li>For business hours, use new lines to separate different days/times</li>
              <li>Get Google Maps embed URL by clicking Share → Embed a map on Google Maps</li>
              <li>Click Save Changes to update the live contact page</li>
              <li>Use Preview to see the actual contact page</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  )
}