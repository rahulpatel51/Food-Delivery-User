"use client"

import { Shield, Users, CheckCircle, AlertTriangle, Phone, Clock, Lock } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SafetyPage() {
  const safetyMeasures = [
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Contactless Delivery",
      description: "Safe, no-contact delivery options to protect you and our delivery partners",
      features: [
        "Leave at door option",
        "Digital payment preferred",
        "Sanitized packaging",
        "Masked delivery partners",
      ],
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Partner Verification",
      description: "All restaurant and delivery partners undergo thorough background verification",
      features: ["Background checks", "Document verification", "Regular health checkups", "Training programs"],
    },
    {
      icon: <Lock className="h-12 w-12" />,
      title: "Data Security",
      description: "Your personal and payment information is protected with enterprise-grade security",
      features: ["256-bit SSL encryption", "PCI DSS compliance", "Secure payment gateways", "Privacy protection"],
    },
    {
      icon: <CheckCircle className="h-12 w-12" />,
      title: "Quality Assurance",
      description: "Regular quality checks and hygiene audits of all partner restaurants",
      features: ["Hygiene audits", "Quality ratings", "Customer feedback", "Regular inspections"],
    },
  ]

  const guidelines = [
    {
      category: "For Customers",
      icon: "👥",
      rules: [
        "Maintain social distancing during delivery",
        "Prefer digital payments over cash",
        "Sanitize hands before and after receiving food",
        "Report any safety concerns immediately",
        "Follow local health guidelines",
      ],
    },
    {
      category: "For Restaurants",
      icon: "🏪",
      rules: [
        "Maintain kitchen hygiene standards",
        "Regular sanitization of premises",
        "Health checkups for staff",
        "Use of masks and gloves mandatory",
        "Temperature checks for employees",
      ],
    },
    {
      category: "For Delivery Partners",
      icon: "🚴",
      rules: [
        "Wear masks and carry sanitizers",
        "Regular health monitoring",
        "Contactless delivery preferred",
        "Sanitize delivery bags regularly",
        "Follow traffic safety rules",
      ],
    },
  ]

  const emergencyContacts = [
    {
      title: "Customer Safety Helpline",
      number: "1800-SAFETY-1",
      availability: "24/7",
      description: "Report safety concerns or emergencies",
    },
    {
      title: "Partner Support",
      number: "1800-PARTNER-1",
      availability: "24/7",
      description: "For restaurant and delivery partner safety issues",
    },
    {
      title: "Technical Support",
      number: "1800-TECH-HELP",
      availability: "24/7",
      description: "App security and technical safety issues",
    },
  ]

  const certifications = [
    {
      name: "ISO 27001",
      description: "Information Security Management",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
    },
    {
      name: "PCI DSS",
      description: "Payment Card Industry Data Security",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
    },
    {
      name: "FSSAI",
      description: "Food Safety and Standards Authority",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
    },
    {
      name: "SOC 2",
      description: "Security, Availability & Confidentiality",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Your Safety is Our Priority</h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                We're committed to ensuring the safety and security of our customers, restaurant partners, and delivery
                partners through comprehensive safety measures and protocols.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4">
                  Safety Guidelines
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4"
                >
                  Report Issue
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-lg">
                <div>
                  <div className="text-3xl font-bold">100%</div>
                  <div className="opacity-90">Verified Partners</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">24/7</div>
                  <div className="opacity-90">Safety Support</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">99.9%</div>
                  <div className="opacity-90">Safe Deliveries</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=500&fit=crop"
                alt="Safety Measures"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Safety Measures */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Safety Measures</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive safety protocols to ensure a secure food delivery experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {safetyMeasures.map((measure, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-8">
                  <div className="text-green-500 mb-6">{measure.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3">{measure.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{measure.description}</p>
                  <div className="space-y-2">
                    {measure.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Guidelines */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Safety Guidelines</h2>
            <p className="text-xl text-gray-600">Important safety protocols for everyone in our ecosystem</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guidelines.map((guideline, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{guideline.icon}</div>
                  <CardTitle className="text-xl">{guideline.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {guideline.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Emergency Contacts</h2>
            <p className="text-xl text-gray-600">Reach out to us immediately for any safety concerns</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <Phone className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{contact.title}</h3>
                  <p className="text-2xl font-bold text-red-600 mb-2">{contact.number}</p>
                  <p className="text-green-600 font-medium mb-3">{contact.availability}</p>
                  <p className="text-gray-600 text-sm">{contact.description}</p>
                  <Button className="mt-4 bg-red-500 hover:bg-red-600">Call Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Safety Certifications</h2>
            <p className="text-xl text-gray-600">We maintain the highest industry standards and certifications</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Image
                    src={cert.image || "/placeholder.svg"}
                    alt={cert.name}
                    width={80}
                    height={80}
                    className="mx-auto mb-4 rounded-lg"
                  />
                  <h3 className="font-semibold mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Safety Tips</h2>
            <p className="text-xl text-gray-600">Important safety reminders for a secure experience</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-l-yellow-500">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-6 w-6 text-yellow-500" />
                  <CardTitle>Before Ordering</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Check restaurant ratings and reviews</li>
                  <li>• Verify delivery address accuracy</li>
                  <li>• Choose contactless delivery when possible</li>
                  <li>• Keep your phone charged and accessible</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Clock className="h-6 w-6 text-blue-500" />
                  <CardTitle>During Delivery</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Track your order in real-time</li>
                  <li>• Be available at the delivery location</li>
                  <li>• Maintain social distancing</li>
                  <li>• Verify delivery partner identity</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <CardTitle>After Delivery</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Check food quality and temperature</li>
                  <li>• Sanitize hands before eating</li>
                  <li>• Rate your delivery experience</li>
                  <li>• Report any issues immediately</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-red-500">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Phone className="h-6 w-6 text-red-500" />
                  <CardTitle>Emergency Situations</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Contact our safety helpline immediately</li>
                  <li>• Document the incident with photos if safe</li>
                  <li>• Seek medical attention if needed</li>
                  <li>• Follow up with our support team</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Safety is Everyone's Responsibility</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Together, we can create a safer food delivery ecosystem. Report any safety concerns and help us maintain the
            highest standards.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4">
              Report Safety Issue
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4"
            >
              Download Safety Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
