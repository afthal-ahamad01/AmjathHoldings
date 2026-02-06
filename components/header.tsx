/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { X, Phone, Mail, Award, Package, Users, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMobile } from "@/hooks/use-mobile"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import "../styles/header.css"

interface HeaderData {
  logoUrl: string
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [headerData, setHeaderData] = useState<HeaderData>({ logoUrl: "/Alwis logo.png" })
  const [headerLoading, setHeaderLoading] = useState(true)
  const pathname = usePathname()
  const isMobile = useMobile()

  // Update cart count from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = localStorage.getItem("cart")
      if (cart) {
        const cartItems = JSON.parse(cart)
        const count = cartItems.reduce((total: number, item: any) => total + item.quantity, 0)
        setCartCount(count)
      }
    }

    updateCartCount()
    window.addEventListener("storage", updateCartCount)
    window.addEventListener("cartUpdated", updateCartCount)

    return () => {
      window.removeEventListener("storage", updateCartCount)
      window.removeEventListener("cartUpdated", updateCartCount)
    }
  }, [])

  // Fetch header data from Firestore
  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        const docRef = doc(db, "header", "config")
        const docSnapshot = await getDoc(docRef)
        
        if (docSnapshot.exists()) {
          const data = docSnapshot.data()
          // Type guard to ensure data has the correct structure
          if (data && typeof data.logoUrl === 'string') {
            setHeaderData({
              logoUrl: data.logoUrl
            })
          }
        }
      } catch (error) {
        console.error("Error fetching header data:", error)
      } finally {
        setHeaderLoading(false)
      }
    }

    fetchHeaderData()
  }, [])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Certification", href: "/certification", icon: Award },
    { name: "Private Labeling", href: "/private-labeling", icon: Package },
    { name: "Contact", href: "/contact", icon: Users },
  ]

  const isActive = (path: string) => {
    if (path === "/" && pathname !== "/") return false
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  if (headerLoading) {
    return (
      <header className="premium-header">
        <div className="main-nav">
          <div className="container">
            <div className="nav-container">
              <div className="logo">
                <div className="logo-placeholder" style={{ width: 200, height: 60, backgroundColor: '#f3f4f6' }} />
              </div>
            </div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="premium-header">
      {/* Main navigation */}
      <div className="main-nav">
        <div className="container">
          <div className="nav-container">
            {/* Logo */}
            <div className="logo">
              <Link href="/">
                <Image 
                  src={headerData.logoUrl || "/Alwis logo.png"} 
                  alt="Alwis Agro Logo" 
                  width={isMobile ? 150 : 200} 
                  height={isMobile ? 45 : 60} 
                  className="logo-image" 
                />
              </Link>
            </div>

            {/* Desktop Navigation Links - Hidden on Mobile */}
            {!isMobile && (
              <nav className="desktop-nav">
                {navLinks.map((link) => {
                  const IconComponent = link.icon
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={isActive(link.href) ? "nav-link active" : "nav-link"}
                    >
                      {IconComponent && <IconComponent className="nav-icon" />}
                      {link.name}
                    </Link>
                  )
                })}
              </nav>
            )}

            {/* Order Now Button - Hidden on Mobile in main nav */}
            {!isMobile && (
              <Link href="/order-now" className="order-now-btn">
                <Button className="premium-btn">Order Now</Button>
              </Link>
            )}

            {/* Mobile Menu Toggle Button */}
            {isMobile && (
              <Button
                variant="ghost"
                size="icon"
                className="mobile-menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobile && isMenuOpen && (
        <div className="mobile-nav">
          <div className="mobile-nav-overlay" onClick={() => setIsMenuOpen(false)} />
          <nav className="mobile-nav-content">
            <div className="mobile-nav-header">
              <Image src={headerData.logoUrl || "/Alwis logo.png"} alt="Alwis Agro Logo" width={150} height={45} className="mobile-logo" />
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)} className="mobile-close-btn">
                <X className="h-6 w-6" />
              </Button>
            </div>

            <div className="mobile-nav-links">
              {navLinks.map((link) => {
                const IconComponent = link.icon
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={isActive(link.href) ? "mobile-nav-link active" : "mobile-nav-link"}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {IconComponent && <IconComponent className="mobile-nav-icon" />}
                    {link.name}
                  </Link>
                )
              })}

              <Link href="/order-now" className="mobile-nav-link special" onClick={() => setIsMenuOpen(false)}>
                <Package className="mobile-nav-icon" />
                Order Now
              </Link>
            </div>

            <div className="mobile-contact-info">
              <div className="mobile-contact-item">
                <Phone className="mobile-contact-icon" />
                <span>+94 777 845 511</span>
              </div>
              <div className="mobile-contact-item">
                <Mail className="mobile-contact-icon" />
                <span>alwisagro63@gmail.com</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}