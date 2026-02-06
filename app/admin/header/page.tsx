/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save, Eye, Upload } from "lucide-react"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { db, storage } from "@/lib/firebase"
import "../../../styles/admin/header.css"

interface HeaderData {
  logoUrl: string
}

export default function AdminHeaderPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [headerData, setHeaderData] = useState<HeaderData>({
    logoUrl: "/Alwis logo.png"
  })
  const [logoPreview, setLogoPreview] = useState<string | null>(null)

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("adminToken")
    if (!token) {
      router.push("/admin/login")
      return
    }

    loadHeaderData()
  }, [router])

  const loadHeaderData = async () => {
    try {
      const docRef = doc(db, "header", "config")
      const docSnapshot = await getDoc(docRef)
      
      if (docSnapshot.exists()) {
        const data = docSnapshot.data() as HeaderData
        setHeaderData(data)
        setLogoPreview(data.logoUrl)
      }
    } catch (error) {
      console.error("Error loading header data:", error)
      toast({
        title: "Error",
        description: "Failed to load header configuration.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setLogoPreview(imageUrl)
      
      try {
        // Upload to Firebase Storage
        const storageRef = ref(storage, `header/logo/${file.name}`)
        await uploadBytes(storageRef, file)
        const downloadURL = await getDownloadURL(storageRef)
        
        setHeaderData(prev => ({ ...prev, logoUrl: downloadURL }))
      } catch (error) {
        console.error("Error uploading logo:", error)
        toast({
          title: "Error",
          description: "Failed to upload logo. Please try again.",
          variant: "destructive",
        })
      }
    }
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const docRef = doc(db, "header", "config")
      await setDoc(docRef, headerData)

      toast({
        title: "Changes saved",
        description: "Header configuration has been updated successfully.",
      })
    } catch (error) {
      console.error("Error saving header data:", error)
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading header configuration...</p>
      </div>
    )
  }

  return (
    <div className="admin-header">
      {/* Header */}
      <div className="header-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="page-title">Header Management</h1>
            <p className="page-subtitle">Manage your website header configuration</p>
          </div>
        </div>
        <div className="header-actions">
          <Button 
            variant="outline" 
            className="preview-btn bg-transparent"
            onClick={() => window.open('/', '_blank')}
          >
            <Eye className="w-4 h-4 mr-2" />
            View Site
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="save-btn">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="content-container">
        <Card className="header-card">
          <div className="card-header">
            <h3 className="card-title">Logo Configuration</h3>
            <p className="card-description">Update your website logo</p>
          </div>
          <div className="lcard-content">
            <div className="llogo-upload-container">
              <div className="llogo-preview">
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="lpreview-image"
                  />
                ) : (
                  <div className="no-logo">
                    <Upload className="lupload-icon" />
                    <span>No logo selected</span>
                  </div>
                )}
              </div>
              <div className="llogo-upload-actions">
                <Label htmlFor="logo-upload" className="lupload-button">
                  Choose Logo
                </Label>
                <Input
                  id="logo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="hidden-input"
                />
                {logoPreview && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setLogoPreview(null)
                      setHeaderData({ ...headerData, logoUrl: "/Alwis logo.png" })
                    }}
                    className="remove-logo-button"
                  >
                    Remove
                  </Button>
                )}
              </div>
              <p className="help-text">Recommended size: 200x60px, PNG format with transparent background</p>
            </div>
          </div>
        </Card>

        {/* Preview */}
        <Card className="preview-card">
          <div className="card-header">
            <h3 className="card-title">Header Preview</h3>
            <p className="card-description">How your header will appear on the website</p>
          </div>
          <div className="card-content">
            <div className="header-preview">
              <div className="preview-nav-container">
                <div className="preview-logo">
                  <img
                    src={logoPreview || "/Alwis logo.png"}
                    alt="Logo preview"
                    className="preview-logo-image"
                  />
                </div>
                <div className="preview-nav-links">
                  <span className="preview-nav-link">Home</span>
                  <span className="preview-nav-link">About</span>
                  <span className="preview-nav-link">Products</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}