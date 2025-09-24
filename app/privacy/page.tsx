"use client"

import { Shield, Eye, Lock, Database, UserCheck, AlertTriangle, Calendar, FileText } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  const lastUpdated = "December 15, 2024"

  const dataTypes = [
    {
      category: "Personal Information",
      icon: <UserCheck className="h-5 w-5" />,
      items: ["Name", "Email address", "Phone number", "Delivery address", "Date of birth"],
      purpose: "Account creation and order delivery",
    },
    {
      category: "Payment Information",
      icon: <Lock className="h-5 w-5" />,
      items: ["Credit/debit card details", "UPI information", "Digital wallet data", "Transaction history"],
      purpose: "Processing payments securely",
    },
    {
      category: "Usage Data",
      icon: <Eye className="h-5 w-5" />,
      items: ["App usage patterns", "Search history", "Order preferences", "Device information"],
      purpose: "Improving user experience",
    },
    {
      category: "Location Data",
      icon: <Database className="h-5 w-5" />,
      items: ["GPS coordinates", "Delivery addresses", "Restaurant proximity", "Route optimization"],
      purpose: "Accurate delivery and recommendations",
    },
  ]

  const rights = [
    {
      title: "Right to Access",
      description: "You can request a copy of all personal data we hold about you.",
    },
    {
      title: "Right to Rectification",
      description: "You can request correction of inaccurate or incomplete data.",
    },
    {
      title: "Right to Erasure",
      description: "You can request deletion of your personal data under certain conditions.",
    },
    {
      title: "Right to Portability",
      description: "You can request your data in a structured, machine-readable format.",
    },
    {
      title: "Right to Object",
      description: "You can object to processing of your data for marketing purposes.",
    },
    {
      title: "Right to Restrict",
      description: "You can request restriction of processing under certain circumstances.",
    },
  ]

  const securityMeasures = [
    {
      title: "Encryption",
      description: "All sensitive data is encrypted both in transit and at rest using industry-standard protocols.",
      icon: "🔐",
    },
    {
      title: "Access Controls",
      description: "Strict access controls ensure only authorized personnel can access your data.",
      icon: "🔑",
    },
    {
      title: "Regular Audits",
      description: "We conduct regular security audits and vulnerability assessments.",
      icon: "🔍",
    },
    {
      title: "Secure Infrastructure",
      description: "Our servers are hosted in secure, certified data centers with 24/7 monitoring.",
      icon: "🏢",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-16 w-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl mb-6 opacity-90">
            Your privacy is our priority. Learn how we collect, use, and protect your information.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Calendar className="h-4 w-4" />
            <span>Last updated: {lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <FileText className="h-6 w-6 text-blue-600" />
                <span>Privacy Overview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Feasto, we are committed to protecting your privacy and ensuring the security of your personal
                information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                when you use our food delivery platform.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-blue-800 font-medium mb-1">Our Commitment</p>
                    <p className="text-blue-700 text-sm">
                      We only collect information necessary to provide our services and never sell your personal data to
                      third parties.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Data Collection */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Information We Collect</h2>
            <p className="text-lg text-gray-600">
              We collect different types of information to provide you with the best service
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dataTypes.map((type, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="text-blue-500">{type.icon}</div>
                    <span>{type.category}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Data Points:</h4>
                    <ul className="space-y-1">
                      {type.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Purpose:</span> {type.purpose}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Use Data */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Service Delivery</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Processing and fulfilling your orders</li>
                    <li>• Coordinating delivery with restaurants and drivers</li>
                    <li>• Providing customer support</li>
                    <li>• Sending order confirmations and updates</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Service Improvement</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Personalizing your experience</li>
                    <li>• Analyzing usage patterns and preferences</li>
                    <li>• Improving our platform and services</li>
                    <li>• Developing new features</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Communication</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Sending promotional offers (with consent)</li>
                    <li>• Important service announcements</li>
                    <li>• Responding to your inquiries</li>
                    <li>• Collecting feedback and reviews</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Legal & Security</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Complying with legal obligations</li>
                    <li>• Preventing fraud and abuse</li>
                    <li>• Ensuring platform security</li>
                    <li>• Resolving disputes</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Security Measures */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How We Protect Your Data</h2>
            <p className="text-lg text-gray-600">
              We implement multiple layers of security to keep your information safe
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityMeasures.map((measure, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{measure.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{measure.title}</h3>
                  <p className="text-sm text-gray-600">{measure.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Your Rights */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Privacy Rights</h2>
            <p className="text-lg text-gray-600">You have control over your personal information</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rights.map((right, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2 text-blue-600">{right.title}</h3>
                  <p className="text-sm text-gray-600">{right.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Data Sharing */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <AlertTriangle className="h-6 w-6 text-amber-500" />
                <span>When We Share Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                We do not sell your personal information. We may share your information only in the following
                circumstances:
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Service Providers</h4>
                  <p className="text-sm text-gray-600">With restaurants and delivery partners to fulfill your orders</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Payment Processors</h4>
                  <p className="text-sm text-gray-600">With secure payment gateways to process transactions</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Legal Requirements</h4>
                  <p className="text-sm text-gray-600">When required by law or to protect our rights and safety</p>
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Business Transfers</h4>
                  <p className="text-sm text-gray-600">In case of merger, acquisition, or sale of assets</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Contact Us About Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">
                If you have questions about this Privacy Policy or want to exercise your rights, please contact us:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Data Protection Officer</h4>
                  <p className="text-blue-700 text-sm mb-1">privacy@feasto.com</p>
                  <p className="text-blue-600 text-xs">Response within 48 hours</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Customer Support</h4>
                  <p className="text-green-700 text-sm mb-1">support@feasto.com</p>
                  <p className="text-green-600 text-xs">24/7 availability</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
