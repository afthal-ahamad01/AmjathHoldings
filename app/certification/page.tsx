"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle } from "lucide-react"
import { doc, getDoc,} from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../../styles/certification-page.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function CertificationPage() {
  const [certifications, setCertifications] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
   const loadCertifications = async () => {
  try {
    const docRef = doc(db, "certifications", "main");
    const docSnapshot = await getDoc(docRef);
    
    if (docSnapshot.exists()) {
      const certsData = docSnapshot.data();
      setCertifications(certsData.certifications || []);
    } else {
      // Fallback to default certifications
      setCertifications([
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
      ]);
    }
  } catch (error) {
    console.error("Error loading certifications:", error);
    // Fallback to default certifications
    setCertifications([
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
    ]);
  } finally {
    setLoading(false);
  }
}
    loadCertifications()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header/>
        <div className="loading-spinner-container">
          <div className="loading-spinner"></div>
          <p>Loading certifications...</p>
        </div>
        <Footer/>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header/>
      {/* Hero Section */}
      <section className="certification-hero">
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
            <div className="breadcrumb">
              <span>Home</span>
              <span className="separator">{">"}</span>
              <span>Certifications</span>
            </div>
            <h1 className="hero-title">OUR CERTIFICATIONS</h1>
          </div>
        </div>
      </section>

      {/* Certifications Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-900 mb-6">OUR CERTIFICATIONS</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Our manufacturing facility is certified by international regulatory standards as follows:
            </p>
          </div>

          <div className="certification-list">
            <ul className="space-y-4">
              {certifications.map((cert, index) => (
                <li key={index} className="certification-item">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  )
}