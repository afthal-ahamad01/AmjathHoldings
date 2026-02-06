
"use client"

import { useState, useEffect } from "react"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Target, Eye,  } from "lucide-react"
import "../../styles/about/mission.css"

interface MissionProps {
  mission?: {
    title: string;
    content: string;
  };
  vision?: {
    title: string;
    content: string;
  };
  values?: {
    title: string;
    content: string;
  };
}

export default function Mission({ mission, vision }: MissionProps) {
  const [aboutContent, setAboutContent] = useState<MissionProps>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAboutContent = async () => {
      try {
        const docRef = doc(db, "about", "content")
        const docSnapshot = await getDoc(docRef)
        
        if (docSnapshot.exists()) {
          setAboutContent(docSnapshot.data() as MissionProps)
        }
      } catch (error) {
        console.error("Error loading about content:", error)
      } finally {
        setLoading(false)
      }
    }

    loadAboutContent()
  }, [])

  if (loading) {
    return <div>Loading...</div>
  }

  const missionData = mission || aboutContent.mission
  const visionData = vision || aboutContent.vision
  // const valuesData = values || aboutContent.values

  return (
    <section className="mission-section">
      <div className="mission-grid">
        {/* Mission */}
        <div className="mission-card">
          <div className="mission-icon">
            <Target className="w-8 h-8" />
          </div>
          <h2 className="mission-title">{missionData?.title || "Our Mission"}</h2>
          <div className="mission-box">
          <p className="mission-text">
            {missionData?.content || "To provide the finest quality Sri Lankan agricultural products to customers worldwide while supporting local farmers and sustainable farming practices."}
          </p>
          </div>
        </div>

        {/* Vision */}
        <div className="mission-card">
          <div className="mission-icon">
            <Eye className="w-8 h-8" />
          </div>
          <h2 className="mission-title">{visionData?.title || "Our Vision"}</h2>
          <div className="mission-box">
          <p className="mission-text">
            {visionData?.content || "To be the leading exporter of premium Sri Lankan agricultural products, recognized globally for quality, sustainability, and innovation."}
          </p>
          </div>
        </div>
        

        {/* Values */}
        {/* <div className="mission-card">
          <div className="mission-icon">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="mission-title">{valuesData?.title || "Our Values"}</h2>
          <p className="mission-content">
            {valuesData?.content || "Quality, Sustainability, Innovation, Customer Focus, Community Support"}
          </p>
        </div> */}
      </div>
    </section>
  )
}