import { Breadcrumb } from "@/components/breadcrumb"
import { ContactForm } from "@/components/contact-form"
import ContactHero from "@/components/contact-hero"
import { ContactInfo } from "@/components/contact-info"
import Footer from "@/components/footer"
import Header from "@/components/header"
import { Separator } from "@/components/ui/separator"

export default function ContactPage() {
  return (
    <div>
      <Header/>
      <ContactHero/>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Contact Us", href: "/contact", active: true },
          ]}
        />

        <div className="max-w-7xl mx-auto mt-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-green-900 mb-2">Get in Touch</h2>
                <p className="text-gray-600">
                  We would love to hear from you. Please fill out the form below or use our contact information.
                </p>
              </div>

              <ContactForm />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-green-900 mb-2">Contact Information</h2>
                <p className="text-gray-600">Reach out to us directly using the following contact details.</p>
              </div>

              <ContactInfo />

              <Separator className="my-8" />

            </div>
          </div>

          <div className="mt-16 bg-green-50 rounded-xl p-8 mb-17">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-green-900 mb-4">Looking for Wholesale Inquiries?</h2>
              <p className="text-gray-600 mb-6">
                If you are interested in bulk orders or wholesale partnerships, our dedicated team is ready to assist you
                with pricing, logistics, and any other information you need.
              </p>
              {/* <div className="inline-flex items-center justify-center bg-green-700 hover:bg-green-900 text-white font-medium py-3 px-6 rounded-md transition-colors">
                <a href="mailto:wholesale@alwisagro.com">wholesale@alwisagro.com</a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}
