"use client"

import { Calendar, FileText, Shield, AlertCircle, CheckCircle, Scale } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TermsPage() {
  const lastUpdated = "December 15, 2024"

  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      content: [
        "By accessing and using Feasto's services, you accept and agree to be bound by the terms and provision of this agreement.",
        "If you do not agree to abide by the above, please do not use this service.",
        "These terms apply to all visitors, users, and others who access or use the service.",
      ],
    },
    {
      id: "definitions",
      title: "2. Definitions",
      content: [
        "'Service' refers to the Feasto platform, including website, mobile application, and related services.",
        "'User' means any individual who accesses or uses our service.",
        "'Restaurant Partner' refers to restaurants listed on our platform.",
        "'Delivery Partner' means individuals who deliver food through our platform.",
        "'Content' includes text, images, audio, video, and other materials available on our service.",
      ],
    },
    {
      id: "eligibility",
      title: "3. User Eligibility",
      content: [
        "You must be at least 18 years old to use our services.",
        "You must provide accurate and complete information when creating an account.",
        "You are responsible for maintaining the confidentiality of your account credentials.",
        "You agree to notify us immediately of any unauthorized use of your account.",
      ],
    },
    {
      id: "services",
      title: "4. Description of Services",
      content: [
        "Feasto provides an online platform connecting users with restaurants and delivery partners.",
        "We facilitate food ordering and delivery but do not prepare food ourselves.",
        "Service availability may vary by location and time.",
        "We reserve the right to modify or discontinue services at any time.",
      ],
    },
    {
      id: "orders",
      title: "5. Orders and Payments",
      content: [
        "All orders are subject to acceptance by the restaurant.",
        "Prices are set by restaurants and may change without notice.",
        "Payment must be made at the time of ordering unless cash on delivery is selected.",
        "We reserve the right to refuse or cancel orders for any reason.",
        "Delivery fees and service charges are clearly displayed before order confirmation.",
      ],
    },
    {
      id: "cancellation",
      title: "6. Cancellation and Refunds",
      content: [
        "Orders may be cancelled before restaurant confirmation without charge.",
        "Cancellation after restaurant confirmation may incur charges.",
        "Refunds are processed according to our refund policy.",
        "We reserve the right to cancel orders due to unavailability or other circumstances.",
      ],
    },
    {
      id: "conduct",
      title: "7. User Conduct",
      content: [
        "You agree not to use the service for any unlawful purpose.",
        "You will not interfere with or disrupt the service or servers.",
        "You will not attempt to gain unauthorized access to any part of the service.",
        "You will treat delivery partners and restaurant staff with respect.",
        "False or misleading reviews are prohibited.",
      ],
    },
    {
      id: "intellectual",
      title: "8. Intellectual Property",
      content: [
        "All content on Feasto is owned by us or our licensors.",
        "You may not reproduce, distribute, or create derivative works without permission.",
        "Trademarks and logos are protected intellectual property.",
        "User-generated content remains your property but you grant us license to use it.",
      ],
    },
    {
      id: "privacy",
      title: "9. Privacy and Data Protection",
      content: [
        "Your privacy is important to us. Please review our Privacy Policy.",
        "We collect and use information as described in our Privacy Policy.",
        "You consent to the collection and use of your information as outlined.",
        "We implement appropriate security measures to protect your data.",
      ],
    },
    {
      id: "liability",
      title: "10. Limitation of Liability",
      content: [
        "Feasto acts as an intermediary between users and restaurants.",
        "We are not liable for food quality, preparation, or safety.",
        "Our liability is limited to the amount paid for the specific order.",
        "We are not responsible for delays due to circumstances beyond our control.",
        "You use the service at your own risk.",
      ],
    },
    {
      id: "indemnification",
      title: "11. Indemnification",
      content: [
        "You agree to indemnify and hold Feasto harmless from any claims arising from your use of the service.",
        "This includes claims related to your violation of these terms.",
        "You are responsible for any damages resulting from your misuse of the service.",
      ],
    },
    {
      id: "termination",
      title: "12. Termination",
      content: [
        "We may terminate or suspend your account at any time for violation of these terms.",
        "You may terminate your account at any time by contacting us.",
        "Upon termination, your right to use the service ceases immediately.",
        "Provisions that should survive termination will remain in effect.",
      ],
    },
    {
      id: "governing",
      title: "13. Governing Law",
      content: [
        "These terms are governed by the laws of India.",
        "Any disputes will be resolved in the courts of Mumbai, Maharashtra.",
        "If any provision is found unenforceable, the remainder remains in effect.",
      ],
    },
    {
      id: "changes",
      title: "14. Changes to Terms",
      content: [
        "We reserve the right to modify these terms at any time.",
        "Changes will be posted on this page with an updated date.",
        "Continued use of the service constitutes acceptance of modified terms.",
        "We encourage you to review these terms periodically.",
      ],
    },
    {
      id: "contact",
      title: "15. Contact Information",
      content: [
        "For questions about these terms, contact us at legal@feasto.com",
        "You can also reach us through our customer support channels.",
        "Our registered office address is available in the About Us section.",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Scale className="h-16 w-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl mb-6 opacity-90">Please read these terms carefully before using our services</p>
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Calendar className="h-4 w-4" />
            <span>Last updated: {lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-4">
            <FileText className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold">Quick Navigation</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
            {sections.slice(0, 10).map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline p-2 rounded hover:bg-blue-50 transition-colors"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-6 w-6 text-amber-500" />
                <CardTitle className="text-xl">Important Notice</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-4">
                These Terms of Service ("Terms") govern your use of Feasto's food delivery platform and services. By
                using our services, you agree to these terms in their entirety.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="text-amber-800 font-medium mb-1">Please Read Carefully</p>
                    <p className="text-amber-700 text-sm">
                      These terms contain important information about your rights and obligations. If you do not agree
                      with these terms, please do not use our services.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={section.id} id={section.id} className="scroll-mt-20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      {String(index + 1).padStart(2, "0")}
                    </Badge>
                    <span>{section.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {section.content.map((paragraph, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                        <p className="text-gray-700 leading-relaxed">{paragraph}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Section */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-green-500" />
                <span>Questions About These Terms?</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms of Service, please don't hesitate to contact us.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Legal Department</h4>
                  <p className="text-blue-700 text-sm">legal@feasto.com</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Customer Support</h4>
                  <p className="text-green-700 text-sm">support@feasto.com</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
