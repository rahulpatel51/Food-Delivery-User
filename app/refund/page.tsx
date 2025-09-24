"use client"

import { RefreshCw, Clock, CreditCard, AlertCircle, CheckCircle, Phone, Mail } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function RefundPage() {
  const refundReasons = [
    {
      category: "Order Issues",
      reasons: [
        "Wrong items delivered",
        "Missing items from order",
        "Food quality issues",
        "Cold or stale food",
        "Incorrect order quantity",
      ],
      processing: "Instant refund",
      badge: "immediate",
    },
    {
      category: "Delivery Problems",
      reasons: [
        "Order not delivered",
        "Excessive delivery delay",
        "Delivery to wrong address",
        "Damaged packaging",
        "Delivery partner issues",
      ],
      processing: "1-2 business days",
      badge: "fast",
    },
    {
      category: "Restaurant Issues",
      reasons: [
        "Restaurant cancelled order",
        "Items unavailable",
        "Restaurant closed",
        "Preparation delays",
        "Hygiene concerns",
      ],
      processing: "Instant refund",
      badge: "immediate",
    },
    {
      category: "Payment Issues",
      reasons: [
        "Double charged",
        "Incorrect amount charged",
        "Payment gateway errors",
        "Promotional code issues",
        "Billing discrepancies",
      ],
      processing: "3-5 business days",
      badge: "standard",
    },
  ]

  const refundMethods = [
    {
      method: "Original Payment Method",
      timeframe: "3-7 business days",
      description: "Refund to the card/account used for payment",
      icon: <CreditCard className="h-6 w-6" />,
      recommended: true,
    },
    {
      method: "Feasto Wallet",
      timeframe: "Instant",
      description: "Credit added to your Feasto wallet for future orders",
      icon: <RefreshCw className="h-6 w-6" />,
      recommended: false,
    },
    {
      method: "Bank Transfer",
      timeframe: "5-7 business days",
      description: "Direct transfer to your bank account",
      icon: <CreditCard className="h-6 w-6" />,
      recommended: false,
    },
  ]

  const refundProcess = [
    {
      step: 1,
      title: "Report Issue",
      description: "Contact us through app, website, or phone within 24 hours of delivery",
      icon: "📱",
    },
    {
      step: 2,
      title: "Investigation",
      description: "Our team reviews your case and may contact restaurant/delivery partner",
      icon: "🔍",
    },
    {
      step: 3,
      title: "Decision",
      description: "We determine eligibility and refund amount based on our policy",
      icon: "⚖️",
    },
    {
      step: 4,
      title: "Processing",
      description: "Refund is processed to your chosen method within specified timeframe",
      icon: "💳",
    },
    {
      step: 5,
      title: "Confirmation",
      description: "You receive confirmation email/SMS with refund details",
      icon: "✅",
    },
  ]

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "immediate":
        return "bg-green-500"
      case "fast":
        return "bg-blue-500"
      case "standard":
        return "bg-orange-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <RefreshCw className="h-16 w-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Refund Policy</h1>
          <p className="text-xl mb-6 opacity-90">
            We're committed to making things right. Learn about our hassle-free refund process.
          </p>
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Quick Processing</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <RefreshCw className="h-4 w-4" />
              <span>Multiple Options</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">99.5%</div>
              <div className="text-gray-600">Refund Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">&lt; 2 hrs</div>
              <div className="text-gray-600">Average Response Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Customer Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">5M+</div>
              <div className="text-gray-600">Refunds Processed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Refund Eligibility */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Refund Eligibility</h2>
            <p className="text-lg text-gray-600">We offer refunds for various issues to ensure your satisfaction</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {refundReasons.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{category.category}</CardTitle>
                    <Badge className={`${getBadgeColor(category.badge)} text-white`}>{category.processing}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.reasons.map((reason, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Refund Process */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Refunds Work</h2>
            <p className="text-lg text-gray-600">Simple 5-step process to get your money back</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {refundProcess.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                  {index < refundProcess.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund Methods */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Refund Methods</h2>
            <p className="text-lg text-gray-600">Choose how you'd like to receive your refund</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {refundMethods.map((method, index) => (
              <Card
                key={index}
                className={`hover:shadow-lg transition-shadow ${method.recommended ? "ring-2 ring-blue-500" : ""}`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-blue-500">{method.icon}</div>
                      <CardTitle className="text-lg">{method.method}</CardTitle>
                    </div>
                    {method.recommended && <Badge className="bg-blue-500 text-white">Recommended</Badge>}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span className="font-medium text-gray-900">{method.timeframe}</span>
                    </div>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <AlertCircle className="h-6 w-6 text-amber-500" />
                <span>Important Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Refund Conditions</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Report issues within 24 hours of delivery</li>
                    <li>• Provide order details and photos if applicable</li>
                    <li>• Refund amount may vary based on issue severity</li>
                    <li>• Partial refunds may apply for partial issues</li>
                    <li>• Promotional discounts are non-refundable</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Processing Times</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Wallet credits: Instant</li>
                    <li>• UPI/Digital wallets: 1-2 business days</li>
                    <li>• Credit/Debit cards: 3-7 business days</li>
                    <li>• Net banking: 3-5 business days</li>
                    <li>• Bank transfers: 5-7 business days</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Need Help with a Refund?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-gray-700 mb-8">
                Our customer support team is here to help you with any refund-related queries
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Call Us</h3>
                  <p className="text-sm text-gray-600 mb-3">24/7 Phone Support</p>
                  <Button className="bg-blue-500 hover:bg-blue-600">1800-123-4567</Button>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Email Us</h3>
                  <p className="text-sm text-gray-600 mb-3">Response within 2 hours</p>
                  <Button className="bg-green-500 hover:bg-green-600">refunds@feasto.com</Button>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RefreshCw className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Live Chat</h3>
                  <p className="text-sm text-gray-600 mb-3">Instant assistance</p>
                  <Button className="bg-purple-500 hover:bg-purple-600">Start Chat</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
