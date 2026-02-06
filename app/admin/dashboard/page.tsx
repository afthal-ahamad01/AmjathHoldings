
"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import PremiumAdminLayout from "@/components/admin/premium-admin-layout"
import { Package, ShoppingCart, Users,Plus, ArrowUpRight} from "lucide-react"
import "../../../styles/admin/premium-dashboard.css"
import Link from "next/link"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import ProtectedRoute from "@/components/ProtectedRoute"


interface StatCardProps {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease"
  icon: React.ReactNode
  color: string
}

function StatCard({ title, value, change, changeType, icon, color }: StatCardProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const numericValue = Number.parseInt(value.replace(/[^0-9]/g, ""))

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0
      const increment = numericValue / 50
      const counter = setInterval(() => {
        current += increment
        if (current >= numericValue) {
          setAnimatedValue(numericValue)
          clearInterval(counter)
        } else {
          setAnimatedValue(Math.floor(current))
        }
      }, 30)
    }, 200)

    return () => clearTimeout(timer)
  }, [numericValue])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="stat-card"
    >
      <Card className="premium-stat-card">
        <CardContent className="astat-card-content">
          <div className="astat-card-header">
            <div className={`astat-icon ${color}`}>{icon}</div>
            <Badge variant={changeType === "increase" ? "default" : "destructive"} className="stat-badge">
              {change}
            </Badge>
          </div>
          <div className="astat-card-body">
            <h3 className="astat-value">
              {value.includes("$") ? "$" : ""}
              {animatedValue.toLocaleString()}
              {value.includes("K") ? "K" : ""}
            </h3>
            <p className="astat-title">{title}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState([
  
    {
      title: "Products",
      value: "0",
      change: "+0%",
      changeType: "increase" as const,
      icon: <Package className="h-6 w-6" />,
      color: "stat-icon-purple",
    },
  ])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch products count
        const productsSnapshot = await getDocs(collection(db, "products"))
        const documentCount = productsSnapshot.size

        

        // Update stats with real data
        setStats([
         
          {
            title: "Products",
            value: documentCount.toString(),
            change: "+0%", // You can calculate this if you track changes
            changeType: "increase",
            icon: <Package className="h-6 w-6" />,
            color: "stat-icon-purple",
          },
        ])
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const quickActions = [
    {
      title: "Add Product",
      description: "Add new product to catalog",
      icon: <Plus className="h-5 w-5" />,
      href: "/admin/products",
      color: "action-card-blue",
    },
    {
      title: "Manage About-Section",
      description: "Manage customer orders",
      icon: <ShoppingCart className="h-5 w-5" />,
      href: "/admin/about-section",
      color: "action-card-green",
    },
    {
      title: "Manage Logo",
      description: "View and manage customers",
      icon: <Users className="h-5 w-5" />,
      href: "/admin/header",
      color: "action-card-purple",
    },
    // {
    //   title: "Analytics",
    //   description: "View detailed reports",
    //   icon: <TrendingUp className="h-5 w-5" />,
    //   href: "/admin/analytics",
    //   color: "action-card-orange",
    // },
  ]

  return (
    <ProtectedRoute>
    <PremiumAdminLayout>
      <div className="premium-dashboard">
        <div className="dashboard-header">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="dashboard-title">Dashboard Overview</h1>
            <p className="dashboard-subtitle"> Welcome back Here is whats happening with your store.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* <Button className="dashboard-action-button">
              <Eye className="h-4 w-4 mr-2" />
              View Store
            </Button> */}
          </motion.div>
        </div>

         {/* Stats Grid */}
        {loading ? (
          <div className="loading-spinner">Loading data...</div>
        ) : (
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="quick-actions-section"
        >
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="quick-action-card"
              >
                   <Link href={action.href}>
         
                <Card className={`action-card ${action.color}`}>
                  <CardContent className="action-card-content">
                    <div className="action-icon">{action.icon}</div>
                    <div className="action-content">
                      <h3 className="action-title">{action.title}</h3>
                      <p className="action-description">{action.description}</p>
                    </div>
                    <ArrowUpRight className="action-arrow" />
                  </CardContent>
                </Card>
            
        </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

       
      </div>
    </PremiumAdminLayout>
    </ProtectedRoute>
  )
}


