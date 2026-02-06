"use client"

import type React from "react"

import { useState} from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

import {
  LogOut,
  X,

} from "lucide-react"
import "../../styles/admin/layout.css"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="admin-layout">
      {/* Sidebar for desktop */}
     
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Image
              src="/placeholder.svg?height=100&width=200"
              alt="Alwis Agro Logo"
              width={150}
              height={50}
              className="logo-image"
            />
          </div>
        </div>



      {/* Main content */}
      <div className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">

          <div className="topbar-right">
            <div className="admin-profile">
              <div className="admin-avatar">
                <Image
                  src="/placeholder.svg?height=100&width=100"
                  alt="Admin"
                  width={40}
                  height={40}
                  className="avatar-image"
                />
              </div>
              <div className="admin-info">
                <span className="admin-name">Admin User</span>
                <span className="admin-role">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile menu */}
        <div
          className={`mobile-menu-overlay ${isMobileMenuOpen ? "open" : ""}`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: isMobileMenuOpen ? 0 : -300 }}
          transition={{ duration: 0.3 }}
          className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}
        >
          <div className="mobile-menu-header">
            <div className="mobile-logo">
              <Image
                src="/placeholder.svg?height=100&width=200"
                alt="Alwis Agro Logo"
                width={150}
                height={50}
                className="logo-image"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(false)}
              className="close-mobile-menu-button"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          <div className="mobile-menu-footer">
            <button  className="mobile-logout-button">
              <LogOut className="mobile-logout-icon" />
              <span>Logout</span>
            </button>
          </div>
        </motion.div>

        {/* Page content */}
        <main className="admin-content">{children}</main>
      </div>
    </div>
  )
}
