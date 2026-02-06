// components/contact-info.tsx
"use client"

import { useState, useEffect } from "react"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

interface ContactInfo {
  address: string
  phone: string
  email: string
  hours: string
  wholesaleEmail: string
  mapEmbedUrl?: string
}

export function ContactInfo() {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadContactInfo = async () => {
      try {
        const docRef = doc(db, "contact", "info")
        const docSnapshot = await getDoc(docRef)
        
        if (docSnapshot.exists()) {
          setContactInfo(docSnapshot.data() as ContactInfo)
        }
      } catch (error) {
        console.error("Error loading contact info:", error)
      } finally {
        setLoading(false)
      }
    }

    loadContactInfo()
  }, [])

  if (loading) {
    return <div>Loading contact information...</div>
  }

  const defaultInfo: ContactInfo = {
    address: "123 Coconut Lane, Colombo, Sri Lanka",
    phone: "+94 11 234 5678",
    email: "info@alwisagro.com",
    hours: "Monday - Friday: 8:00 AM - 5:00 PM\nSaturday: 9:00 AM - 1:00 PM\nSunday: Closed",
    wholesaleEmail: "wholesale@alwisagro.com"
  }

  const info = contactInfo || defaultInfo

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <MapPin className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-gray-900">Address</h3>
          <p className="text-gray-600 whitespace-pre-line">{info.address}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Phone className="w-6 h-6 text-green-600 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-gray-900">Phone</h3>
          <p className="text-gray-600">{info.phone}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Mail className="w-6 h-6 text-green-600 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-gray-900">Email</h3>
          <p className="text-gray-600">{info.email}</p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <Clock className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-gray-900">Business Hours</h3>
          <p className="text-gray-600 whitespace-pre-line">{info.hours}</p>
        </div>
      </div>

      {info.mapEmbedUrl && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Location</h3>
          <div className="rounded-lg overflow-hidden">
            <iframe
              src={info.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      )}
    </div>
  )
}