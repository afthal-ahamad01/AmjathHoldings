

// import type React from "react"
// import { useRef, useState, useEffect } from "react"
// import { motion, useInView } from "framer-motion"
// import { doc, getDoc } from "firebase/firestore"
// import { db } from "@/lib/firebase"
// import "../../styles/about/values.css"

// interface ValueItem {
//   title: string
//   description: string
// }

// interface ValuesData {
//   title: string
//   items: ValueItem[]
// }

// function ValueCard({ title, description, isInView }: { 
//   title: string; 
//   description: string; 
//   isInView: boolean; 
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
//       transition={{ duration: 0.6 }}
//       className="value-card"
//     >
//       <h3 className="value-title">{title}</h3>
//       <p className="value-description">{description}</p>
//     </motion.div>
//   )
// }

// export default function Values() { // Remove the props parameter
//   const sectionRef = useRef(null)
//   const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
//   const [values, setValues] = useState<ValuesData | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   // Default values if no data is provided or if data is malformed
//   const defaultValues: ValuesData = {
//     title: "Our Core Values",
//     items: [
//       {
//         title: "Quality",
//         description: "We ensure that only the best products reach our customers, maintaining strict quality control throughout our supply chain.",
//       },
//       {
//         title: "Integrity",
//         description: "We conduct our business with honesty and transparency, building trust with our partners and customers.",
//       },
//       {
//         title: "Sustainability",
//         description: "We are committed to environmentally friendly farming practices that preserve natural resources for future generations.",
//       },
//       {
//         title: "Community",
//         description: "We support local farmers and contribute to the development of rural communities across Sri Lanka.",
//       },
//     ]
//   }

//   useEffect(() => {
//     const fetchValuesData = async () => {
//       try {
//         setLoading(true)
        
//         // Fetch from Firestore
//         const docRef = doc(db, "about", "content")
//         const docSnapshot = await getDoc(docRef)
        
//         console.log("Document exists:", docSnapshot.exists());
        
//         if (docSnapshot.exists()) {
//           const data = docSnapshot.data()
//           console.log("Full document data:", data);
//           console.log("Values field:", data.values);
          
//           // Check if values data exists and has the correct structure
//           if (data.values && data.values.title && Array.isArray(data.values.items)) {
//             console.log("Values data has correct structure");
            
//             // Clean the items array
//             // eslint-disable-next-line @typescript-eslint/no-explicit-any
//             const cleanedItems = data.values.items.map((item: any) => ({
//               title: item.title || "",
//               description: item.description || ""
//             })).filter((item: ValueItem) => item.title && item.description);
            
//             setValues({
//               title: data.values.title,
//               items: cleanedItems
//             });
//           } else {
//             console.log("Values data structure is incorrect, using default values");
//             setValues(defaultValues)
//           }
//         } else {
//           // Use default values if no document exists
//           console.log("No about document found, using default values");
//           setValues(defaultValues)
//         }
//       } catch (err) {
//         console.error("Error fetching values data:", err)
//         setError("Failed to load values data")
//         setValues(defaultValues)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchValuesData()
//   }, []) // Empty dependency array since we're not using props

//   // Rest of the component remains the same...
//   if (loading) {
//     return (
//       <section className="values-section py-20">
//         <div className="values-header">
//           <h2 className="values-title">Our Core Values</h2>
//           <div className="values-divider">
//             <span className="divider-dot"></span>
//             <span className="divider-line"></span>
//             <span className="divider-dot"></span>
//           </div>
//           <p className="values-subtitle">These principles guide everything we do at Alwis Agro</p>
//         </div>
//         <div className="values-grid">
//           {[1, 2, 3, 4].map((item) => (
//             <div key={item} className="value-card">
//               <div className="h-6 bg-gray-200 rounded w-3/4 mb-4 animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded w-full mb-2 animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
//             </div>
//           ))}
//         </div>
//       </section>
//     )
//   }

//   if (error && !values) {
//     return (
//       <section className="values-section py-20">
//         <div className="values-header">
//           <h2 className="values-title">Our Core Values</h2>
//           <div className="text-red-600 mb-4">{error}</div>
//         </div>
//       </section>
//     )
//   }

//   // Safely access values data with fallbacks
//   const displayValues = values || defaultValues
//   const valuesTitle = displayValues.title || defaultValues.title
//   const valuesItems = displayValues.items && Array.isArray(displayValues.items) 
//     ? displayValues.items 
//     : defaultValues.items

//   return (
//     <section ref={sectionRef} className="values-section py-20">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//         transition={{ duration: 0.6 }}
//         className="values-header"
//       >
//         <h2 className="values-title">{valuesTitle}</h2>
//         <div className="values-divider">
//           <span className="divider-dot"></span>
//           <span className="divider-line"></span>
//           <span className="divider-dot"></span>
//         </div>
//         <p className="values-subtitle">These principles guide everything we do at Alwis Agro</p>
//       </motion.div>

//       <div className="values-grid">
//         {valuesItems.map((value, index) => (
//           <ValueCard
//             key={index}
//             title={value.title}
//             description={value.description}
//             isInView={isInView}
//           />
//         ))}
//       </div>
//     </section>
//   )
// }

"use client"

import type React from "react"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Heart, Shield, Leaf, Users } from "lucide-react"
import "../../styles/about/values.css"

interface ValueCardProps {
  icon: React.ReactNode
  title: string
  description: string
  index: number
  isInView: boolean
}

function ValueCard({ icon, title, description, index, isInView }: ValueCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="value-card"
    >
      <div className="value-icon">{icon}</div>
      <h3 className="value-title">{title}</h3>
      <p className="value-description">{description}</p>
    </motion.div>
  )
}

export default function Values() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Quality",
      description:
        "We ensure that only the best products reach our customers, maintaining strict quality control throughout our supply chain.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Integrity",
      description:
        "We conduct our business with honesty and transparency, building trust with our partners and customers.",
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Sustainability",
      description:
        "We are committed to environmentally friendly farming practices that preserve natural resources for future generations.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community",
      description: "We support local farmers and contribute to the development of rural communities across Sri Lanka.",
    },
  ]

  return (
    <section ref={sectionRef} className="values-section py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="values-header"
      >
        <h2 className="values-title">Our Core Values</h2>
        <div className="values-divider">
          <span className="divider-dot"></span>
          <span className="divider-line"></span>
          <span className="divider-dot"></span>
        </div>
        <p className="values-subtitle">These principles guide everything we do at Alwis Agro</p>
      </motion.div>

      <div className="values-grid">
        {values.map((value, index) => (
          <ValueCard
            key={index}
            icon={value.icon}
            title={value.title}
            description={value.description}
            index={index}
            isInView={isInView}
          />
        ))}
      </div>
    </section>
  )
}
