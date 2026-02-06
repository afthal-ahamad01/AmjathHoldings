"use client"

import { useState, useEffect } from "react"

export function ContactMap() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
      <div className="relative h-[300px] bg-gray-100">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
          </div>
        )}

        {/* This would be replaced with an actual map integration like Google Maps */}
        {isLoaded && (
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798467936929!2d79.87196491477269!3d7.167305994826465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2ee6f73e0a5c5%3A0x5b06e38e2b0a2c3d!2sKatunayake!5e0!3m2!1sen!2slk!4v1650450987654!5m2!1sen!2slk"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          ></iframe>
        )}
      </div>
      <div className="bg-white p-4">
        <h3 className="font-semibold text-gray-900">Our Location</h3>
        <p className="text-gray-600 text-sm mt-1">
          Conveniently located near Bandaranaike International Airport, Katunayake
        </p>
      </div>
    </div>
  )
}
