/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import {
  LayoutDashboard,
  Package,
  Award,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  FileText,
  MessageSquare,
  Tag,
} from "lucide-react"
import { onAuthStateChanged, signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import "../../styles/admin/premium-admin-layout.css"

interface PremiumAdminLayoutProps {
  children: React.ReactNode
}

export default function PremiumAdminLayout({ children }: PremiumAdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()

  useEffect(() => {
    // Check authentication state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true)
        setUser(user)
      } else {
        setIsAuthenticated(false)
        setUser(null)
        // Redirect to login if not authenticated
        if (pathname.startsWith('/admin')) {
          router.push('/admin/login')
        }
      }
    })

    return () => unsubscribe()
  }, [router, pathname])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false)
      } else {
        setIsSidebarOpen(true)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      localStorage.removeItem("adminToken")
      toast({
        title: "Logged out",
        description: "You have been logged out successfully.",
      })
      router.push("/admin/login")
    } catch (error) {
      console.error("Logout error:", error)
      toast({
        title: "Logout failed",
        description: "There was an error logging out. Please try again.",
        variant: "destructive",
      })
    }
  }

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard className="menu-icon" />,
      path: "/admin/dashboard",
    },
    {
      title: "Products",
      icon: <Package className="menu-icon" />,
      path: "/admin/products",
    },
    {
      title: "About Management",
      icon: <FileText className="menu-icon" />,
      path: "/admin/about",
    },
    {
      title: "Certifications",
      icon: <Award className="menu-icon" />,
      path: "/admin/certification",
    },
    {
      title: "Private Labeling",
      icon: <Tag className="menu-icon" />,
      path: "/admin/private-labeling",
    },
    {
      title: "Contact Management",
      icon: <MessageSquare className="menu-icon" />,
      path: "/admin/contact",
    },
  ]

  const isActive = (path: string) => pathname === path

  // Show loading state while checking authentication
  if (isAuthenticated === null) {
    return (
      <div className="admin-loading-screen">
        <div className="admin-loading-spinner"></div>
        <p>Checking authentication...</p>
      </div>
    )
  }

  // Redirect to login if not authenticated (this will happen automatically via the useEffect)
  if (!isAuthenticated) {
    return (
      <div className="admin-loading-screen">
        <div className="admin-loading-spinner"></div>
        <p>Redirecting to login...</p>
      </div>
    )
  }

  return (
    <div className="premium-admin-layout">
      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="sidebar-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || isMobileMenuOpen) && (
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`premium-sidebar ${isMobileMenuOpen ? "mobile-open" : ""}`}
          >
            <div className="sidebar-header">
              <div className="sidebar-logo">
                <Image src="/Alwis logo.png" alt="Alwis Agro Logo" width={120} height={40} className="slogo-image" />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setIsSidebarOpen(false)
                  setIsMobileMenuOpen(false)
                }}
                className="close-sidebar-button"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <nav className="sidebar-nav">
              <ul className="anav-menu">
                {menuItems.map((item) => (
                  <li key={item.title} className="anav-item">
                    <Link
                      href={item.path}
                      className={`anav-link ${isActive(item.path) ? "active" : ""}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.icon}
                      <span className="anav-text">{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sidebar-footer">
              <button onClick={handleLogout} className="logout-button">
                <LogOut className="logout-icon" />
                <span className="logout-text">Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`premium-main ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        {/* Top Bar */}
        <header className="premium-topbar">
          <div className="topbar-left">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setIsMobileMenuOpen(!isMobileMenuOpen)
                } else {
                  setIsSidebarOpen(!isSidebarOpen)
                }
              }}
              className="toggle-sidebar-button"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="search-container">
              <Search className="search-icon" />
              <input type="text" placeholder="Search..." className="search-input" />
            </div>
          </div>

          <div className="topbar-right">
            <Button variant="ghost" size="icon" className="notification-button">
              <Bell className="h-5 w-5" />
              <span className="notification-badge">3</span>
            </Button>

            <div className="admin-profile">
              <div className="admin-info">
                <span className="admin-name">{user?.email || 'Admin User'}</span>
                <span className="admin-role">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="premium-content">{children}</main>
      </div>
    </div>
  )
}