/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save, Eye, Plus, Trash2 } from "lucide-react"
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, // Change from updateDoc to setDoc
} from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../../../styles/admin/admin-certifications.css"

export default function AdminCertificationsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [certifications, setCertifications] = useState<string[]>([])
  const [newCertification, setNewCertification] = useState("")

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("adminToken")
    if (!token) {
      router.push("/admin/login")
      return
    }

    loadCertifications()
  }, [router])

const loadCertifications = async () => {
  try {
    // Use a consistent document ID
    const docRef = doc(db, "certifications", "main");
    const docSnapshot = await getDoc(docRef);
    
    if (docSnapshot.exists()) {
      const certsData = docSnapshot.data();
      setCertifications(certsData.certifications || []);
    } else {
      // Initialize with default certifications if none exist
      const defaultCerts = [
        "ISO/HACCP Organic Certification with Coconut Exporters",
        "EU Organic Certificate",
        "JAS Organic Certificate",
        "USDA Organic",
        "BRC Certificate",
        "Rainforest Alliance Certificate",
        "Fairtrade Premium",
        "Nutritional Certificate",
        "Good Manufacturing Practice Certificate",
        "Halal Certificate",
        "ISO 22000 HACCP",
        "GMP Certificate",
      ];
      setCertifications(defaultCerts);
      
      // Create the initial document
      await setDoc(docRef, {
        certifications: defaultCerts,
        createdAt: new Date()
      });
    }
  } catch (error) {
    console.error("Error loading certifications:", error);
    toast({
      title: "Error",
      description: "Failed to load certifications.",
      variant: "destructive",
    });
  } finally {
    setIsLoading(false);
  }
}
const handleSave = async () => {
  setIsSaving(true);

  try {
    const certsSnapshot = await getDocs(collection(db, "certifications"));
    
    // Always use a consistent document ID
    const docRef = doc(db, "certifications", "main");
    
    await setDoc(docRef, {
      certifications: certifications.filter(cert => cert.trim() !== ""),
      updatedAt: new Date()
    });

    toast({
      title: "Changes saved",
      description: "Certifications have been updated successfully.",
    });
  } catch (error) {
    console.error("Error saving certifications:", error);
    toast({
      title: "Error",
      description: "Failed to save certifications. Please try again.",
      variant: "destructive",
    });
  } finally {
    setIsSaving(false);
  }
}
  const handleAddCertification = () => {
    if (newCertification.trim()) {
      setCertifications([...certifications, newCertification.trim()])
      setNewCertification("")
    }
  }

  const handleRemoveCertification = (index: number) => {
    setCertifications(certifications.filter((_, i) => i !== index))
  }

  const handleUpdateCertification = (index: number, value: string) => {
    const updatedCerts = [...certifications]
    updatedCerts[index] = value
    setCertifications(updatedCerts)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAddCertification()
    }
  }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading certifications...</p>
      </div>
    )
  }

  return (
    <div className="admin-certifications">
      {/* Header */}
      <div className="certifications-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="page-title">Certifications Management</h1>
            <p className="page-subtitle">Manage your company certifications and accreditations</p>
          </div>
        </div>
        <div className="header-actions">
          {/* <Button 
            variant="outline" 
            className="preview-btn bg-transparent"
            onClick={() => window.open('/certifications', '_blank')}
          >
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button> */}
          <Button onClick={handleSave} disabled={isSaving} className="save-btn">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="content-container">
        <Card className="certifications-card">
          <div className="card-header">
            <h3 className="card-title">Certifications List</h3>
            <p className="card-description">
              Add, edit, or remove certifications. These will be displayed on the certifications page.
            </p>
          </div>

          <div className="card-content">
            {/* Add New Certification */}
            <div className="add-certification-form">
              <div className="form-group">
                <Label htmlFor="new-certification">Add New Certification</Label>
                <div className="input-with-button">
                  <Input
                    id="new-certification"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter certification name"
                    className="certification-input"
                  />
                  <Button
                    onClick={handleAddCertification}
                    disabled={!newCertification.trim()}
                    className="add-button"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
              </div>
            </div>

            {/* Certifications List */}
            <div className="certifications-list">
              <Label>Current Certifications ({certifications.length})</Label>
              
              {certifications.length === 0 ? (
                <div className="empty-state">
                  <p>No certifications added yet. Start by adding your first certification above.</p>
                </div>
              ) : (
                <div className="certifications-grid">
                  {certifications.map((certification, index) => (
                    <div key={index} className="certification-item">
                      <Input
                        value={certification}
                        onChange={(e) => handleUpdateCertification(index, e.target.value)}
                        placeholder="Certification name"
                        className="certification-input"
                      />
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleRemoveCertification(index)}
                        className="remove-button"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="instructions">
              <h4 className="instructions-title">Instructions:</h4>
              <ul className="instructions-list">
                <li>Click Add to include a new certification</li>
                <li>Click the trash icon to remove a certification</li>
                <li>Edit certifications directly in the input fields</li>
                <li>Click Save Changes to update the live page</li>
                <li>Use Preview to see how the page will look</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}