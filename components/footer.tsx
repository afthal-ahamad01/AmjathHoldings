"use client"

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

const Footer = () => {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, 'contact', 'info');
        const docSnapshot = await getDoc(docRef);
        
        if (docSnapshot.exists()) {
          const data = docSnapshot.data() as ContactInfo;
          setContactInfo(data);
        } else {
          // Use default values if no document exists
          setContactInfo({
            address: "123 Export Avenue, Agriculture District, Sri Lanka",
            phone: "+94 11 234 5678",
            email: "info@alwisagro.com"
          });
        }
      } catch (err) {
        console.error('Error fetching contact info:', err);
        setError('Failed to load contact information');
        // Use default values on error
        setContactInfo({
          address: "123 Export Avenue, Agriculture District, Sri Lanka",
          phone: "+94 11 234 5678",
          email: "info@alwisagro.com"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, []);

  if (loading) {
    return (
      <footer className="bg-gray-900 text-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Loading skeletons for all sections */}
              {[1, 2, 3, 4].map((item) => (
                <div key={item}>
                  <div className="h-6 bg-gray-800 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-800 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-800 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gray-900 text-white pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-green-500">Best</span>
              <span className="text-amber-500">Co</span>
            </h3>
            <p className="mb-4 text-gray-300">
              Your trusted partner for premium quality agricultural exports.
              We connect farmers with global markets, ensuring the highest standards
              and sustainable practices.
            </p>
            <div className="flex space-x-3">
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-9 w-9 rounded-full hover:text-green-500"
                asChild
              >
                <Link href={contactInfo?.socialMedia?.facebook || "#"} target="_blank">
                  <Facebook className="h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-9 w-9 rounded-full hover:text-green-500"
                asChild
              >
                <Link href={contactInfo?.socialMedia?.twitter || "#"} target="_blank">
                  <Twitter className="h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-9 w-9 rounded-full hover:text-green-500"
                asChild
              >
                <Link href={contactInfo?.socialMedia?.instagram || "#"} target="_blank">
                  <Instagram className="h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-9 w-9 rounded-full hover:text-green-500"
                asChild
              >
                <Link href={contactInfo?.socialMedia?.linkedin || "#"} target="_blank">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-green-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-green-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-green-500 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/certification" className="text-gray-300 hover:text-green-500 transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-green-500 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-gray-300 hover:text-blue-500 transition-colors">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-green-500 mt-0.5" />
                <span className="text-gray-300">
                  {contactInfo?.address || "123 Export Avenue, Agriculture District, Sri Lanka"}
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-green-500" />
                <span className="text-gray-300">{contactInfo?.phone || "+94 11 234 5678"}</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-green-500" />
                <span className="text-gray-300">{contactInfo?.email || "info@alwisagro.com"}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Newsletter</h3>
            <p className="mb-4 text-gray-300">
              Subscribe to our newsletter for the latest updates on products,
              agricultural insights, and export opportunities.
            </p>
            <div className="flex flex-col space-y-2">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 border-gray-700 text-white"
              />
              <Button className="bg-green-600 hover:bg-green-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AlwisAgro Exports. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
            <Link href="/privacy-policy" className="hover:text-green-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-green-500 transition-colors">
              Terms of Service
            </Link>
            <Link href="/shipping-policy" className="hover:text-green-500 transition-colors">
              Shipping Policy
            </Link>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
            {error} (Using default contact information)
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;