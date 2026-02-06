/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Lock, Mail, ArrowRight, Shield, ArrowLeft } from "lucide-react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import "../../../styles/admin/admin-auth.css"

export default function AdminLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

// In your handleSubmit function in admin login page
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsLoading(true)

  try {
    // Sign in with Firebase Authentication
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    
    // Store authentication state
    localStorage.setItem("adminToken", "authenticated")
    
    toast({
      title: "Login Successful",
      description: "Welcome back to the admin dashboard!",
    })
    
    router.push("/admin/dashboard")
  } catch (error: any) {
    console.error("Login error:", error)
    
    let errorMessage = "Login failed. Please try again."
    if (error.code === "auth/invalid-credential") {
      errorMessage = "Invalid email or password."
    } else if (error.code === "auth/too-many-requests") {
      errorMessage = "Account temporarily disabled due to too many failed attempts."
    } else if (error.code === "auth/user-not-found") {
      errorMessage = "No account found with this email."
    }

    toast({
      title: "Login Failed",
      description: errorMessage,
      variant: "destructive",
    })
  } finally {
    setIsLoading(false)
  }
}

  return (
    <div className="admin-auth-container">
        <div className="lback-link">
          <Link href="/" className="lback-button">
            <ArrowLeft className="lback-icon" />
            Back to Home
          </Link>
        </div>
     

      <div className="admin-auth-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="admin-auth-card-container"
        >
          <Card className="admin-auth-card">
            <CardHeader className="admin-auth-header">
              <div className="admin-auth-logo">
                <div className="admin-auth-logo-icon">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <div className="admin-auth-logo-text">
                  <CardTitle className="admin-auth-title">Admin Portal</CardTitle>
                  <CardDescription className="admin-auth-subtitle">BestCo Management System</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="admin-auth-form-container">
              <form onSubmit={handleSubmit} className="admin-auth-form">
                <div className="admin-form-group">
                  <Label htmlFor="email" className="admin-form-label">
                    Email Address
                  </Label>
                  <div className="admin-input-container">
                    <Mail className="admin-input-icon" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@alwisagro.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="admin-input"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <Label htmlFor="password" className="admin-form-label">
                    Password
                  </Label>
                  <div className="admin-input-container">
                    <Lock className="admin-input-icon" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="admin-input"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="admin-password-toggle"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="admin-form-options">
                  <div className="admin-checkbox-container">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    />
                    <Label htmlFor="remember" className="admin-checkbox-label">
                      Remember me
                    </Label>
                  </div>
                  {/* <Link href="/admin/forgot-password" className="admin-forgot-link">
                    Forgot password?
                  </Link> */}
                </div>

                <Button type="submit" className="admin-submit-button" disabled={isLoading}>
                  {isLoading ? (
                    <div className="admin-loading-spinner" />
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="admin-auth-footer">
                {/* <p className="admin-auth-footer-text">
                  Do not have an account?{" "}
                  <Link href="/admin/register" className="admin-auth-link">
                    Create Account
                  </Link>
                </p> */}
              </div> 
            </CardContent>
          </Card>

         
        </motion.div>
      </div>
    </div>
  )
}