/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Lock, Mail, User, Phone, ArrowRight, Shield } from "lucide-react"
import "../../../styles/admin/admin-auth.css"
import { doc, setDoc } from "firebase/firestore";
import { db } from '../../../lib/firebase';

export default function AdminRegister() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation checks (keep your existing ones)
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive",
      });
      return;
    }

    if (!agreeToTerms) {
      toast({
        title: "Terms Required",
        description: "Please agree to the terms and conditions.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

   try {
    // 1. Create auth user
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      formData.email,
      formData.password
    );

    // 2. Save additional user data to Firestore
    await setDoc(doc(db, "admins", userCredential.user.uid), {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      createdAt: new Date(),
      role: "admin",
      uid: userCredential.user.uid,
    });

    toast({
      title: "Registration Successful",
      description: "Your admin account has been created!",
    });

    router.push("/admin/dashboard");
  } catch (error: any) {
    // ... (keep your existing error handling)
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="admin-auth-container">
      <div className="admin-auth-background">
        <Image
          src="/coconut-plantation-background.png"
          alt="Coconut Plantation"
          fill
          className="object-cover"
          priority
        />
        <div className="admin-auth-overlay" />
      </div>

      <div className="admin-auth-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="admin-auth-card-container"
        >
          <Card className="admin-auth-card admin-register-card">
            <CardHeader className="admin-auth-header">
              <div className="admin-auth-logo">
                <div className="admin-auth-logo-icon">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <div className="admin-auth-logo-text">
                  <CardTitle className="admin-auth-title">Create Admin Account</CardTitle>
                  <CardDescription className="admin-auth-subtitle">Join the Alwis Agro Management Team</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="admin-auth-form-container">
              <form onSubmit={handleSubmit} className="admin-auth-form">
                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <Label htmlFor="firstName" className="admin-form-label">
                      First Name
                    </Label>
                    <div className="admin-input-container">
                      <User className="admin-input-icon" />
                      <Input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="admin-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <Label htmlFor="lastName" className="admin-form-label">
                      Last Name
                    </Label>
                    <div className="admin-input-container">
                      <User className="admin-input-icon" />
                      <Input
                        id="lastName"
                        name="lastName"
                        type="text"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="admin-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="admin-form-group">
                  <Label htmlFor="email" className="admin-form-label">
                    Email Address
                  </Label>
                  <div className="admin-input-container">
                    <Mail className="admin-input-icon" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john.doe@alwisagro.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="admin-input"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <Label htmlFor="phone" className="admin-form-label">
                    Phone Number
                  </Label>
                  <div className="admin-input-container">
                    <Phone className="admin-input-icon" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+94 77 123 4567"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="admin-input"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <Label htmlFor="password" className="admin-form-label">
                      Password
                    </Label>
                    <div className="admin-input-container">
                      <Lock className="admin-input-icon" />
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create password"
                        value={formData.password}
                        onChange={handleInputChange}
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

                  <div className="admin-form-group">
                    <Label htmlFor="confirmPassword" className="admin-form-label">
                      Confirm Password
                    </Label>
                    <div className="admin-input-container">
                      <Lock className="admin-input-icon" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="admin-input"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="admin-password-toggle"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="admin-form-options">
                  <div className="admin-checkbox-container">
                    <Checkbox
                      id="terms"
                      checked={agreeToTerms}
                      onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                    />
                    <Label htmlFor="terms" className="admin-checkbox-label">
                      I agree to the{" "}
                      <Link href="/terms" className="admin-auth-link">
                        Terms and Conditions
                      </Link>
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="admin-submit-button" disabled={isLoading}>
                  {isLoading ? (
                    <div className="admin-loading-spinner" />
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="admin-auth-footer">
                <p className="admin-auth-footer-text">
                  Already have an account?{" "}
                  <Link href="/admin/login" className="admin-auth-link">
                    Sign In
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
