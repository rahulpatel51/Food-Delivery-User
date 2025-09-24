"use client"

import { useState } from "react"
import { Search, HelpCircle, MessageCircle, Phone, Mail, ChevronDown, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openFaq, setOpenFaq] = useState<string | null>(null)

  const categories = [
    {
      title: "Orders & Delivery",
      icon: "🛵",
      description: "Track orders, delivery issues, refunds",
      count: "15 articles",
    },
    {
      title: "Account & Profile",
      icon: "👤",
      description: "Login issues, profile settings, security",
      count: "12 articles",
    },
    {
      title: "Payments & Billing",
      icon: "💳",
      description: "Payment methods, billing, refunds",
      count: "18 articles",
    },
    {
      title: "Restaurant Partners",
      icon: "🏪",
      description: "Partner registration, menu management",
      count: "20 articles",
    },
    {
      title: "Delivery Partners",
      icon: "🚴",
      description: "Partner app, earnings, requirements",
      count: "14 articles",
    },
    {
      title: "Technical Issues",
      icon: "⚙️",
      description: "App problems, website issues, bugs",
      count: "10 articles",
    },
  ]

  const faqs = [
    {
      id: "1",
      category: "Orders",
      question: "How can I track my order?",
      answer:
        "You can track your order in real-time through the FoodieExpress app or website. Go to 'My Orders' section and click on the active order to see live tracking with delivery partner location and estimated delivery time.",
    },
    {
      id: "2",
      category: "Orders",
      question: "What if my order is delayed?",
      answer:
        "If your order is delayed beyond the estimated time, you'll receive automatic updates. You can also contact our support team for assistance. In case of significant delays, you may be eligible for compensation or refund.",
    },
    {
      id: "3",
      category: "Payments",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major payment methods including Credit/Debit cards, UPI, Net Banking, Digital Wallets (Paytm, PhonePe, Google Pay), and Cash on Delivery in select areas.",
    },
    {
      id: "4",
      category: "Payments",
      question: "How do refunds work?",
      answer:
        "Refunds are processed within 5-7 business days to your original payment method. For wallet payments, refunds are instant. You can track refund status in the 'My Orders' section.",
    },
    {
      id: "5",
      category: "Account",
      question: "How do I reset my password?",
      answer:
        "Click on 'Forgot Password' on the login page, enter your registered email/phone number, and follow the instructions sent to reset your password.",
    },
    {
      id: "6",
      category: "Delivery",
      question: "What are your delivery hours?",
      answer:
        "We deliver 24/7 in most areas. However, restaurant availability may vary. You can check restaurant timings on their individual pages.",
    },
  ]

  const contactOptions = [
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Live Chat",
      description: "Chat with our support team",
      availability: "24/7 Available",
      action: "Start Chat",
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Phone Support",
      description: "Call our customer care",
      availability: "24/7 Available",
      action: "1800-123-4567",
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Email Support",
      description: "Send us your queries",
      availability: "Response in 2-4 hours",
      action: "support@foodieexpress.com",
    },
  ]

  const filteredFaqs = searchQuery
    ? faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : faqs

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">How can we help you?</h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            Find answers to your questions or get in touch with our support team
          </p>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
            <Input
              type="text"
              placeholder="Search for help articles, FAQs, or topics..."
              className="pl-12 pr-4 py-4 text-lg border-0 rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Immediate Help?</h2>
            <p className="text-lg text-gray-600">Choose the best way to reach us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactOptions.map((option, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-8">
                  <div className="text-blue-500 flex justify-center mb-4">{option.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
                  <p className="text-gray-600 mb-3">{option.description}</p>
                  <p className="text-sm text-green-600 mb-4">{option.availability}</p>
                  <Button className="w-full bg-blue-500 hover:bg-blue-600">{option.action}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse Help Topics</h2>
            <p className="text-lg text-gray-600">Find answers organized by category</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{category.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{category.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{category.description}</p>
                      <p className="text-blue-600 text-sm font-medium">{category.count}</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Quick answers to common questions</p>
          </div>
          <div className="space-y-4">
            {filteredFaqs.map((faq) => (
              <Collapsible
                key={faq.id}
                open={openFaq === faq.id}
                onOpenChange={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              >
                <Card>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <HelpCircle className="h-5 w-5 text-blue-500" />
                          <CardTitle className="text-left">{faq.question}</CardTitle>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-gray-400 transition-transform ${
                            openFaq === faq.id ? "transform rotate-180" : ""
                          }`}
                        />
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            ))}
          </div>
          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500">Try searching with different keywords</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
            <p className="text-lg text-gray-600">Send us a message and we'll get back to you soon</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Contact Support</CardTitle>
              <CardDescription>Describe your issue and we'll help you resolve it</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="Enter your full name" required />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="Enter your email" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <Label htmlFor="category">Issue Category *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="order">Order Issues</SelectItem>
                        <SelectItem value="payment">Payment Problems</SelectItem>
                        <SelectItem value="delivery">Delivery Issues</SelectItem>
                        <SelectItem value="account">Account Problems</SelectItem>
                        <SelectItem value="technical">Technical Issues</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input id="subject" placeholder="Brief description of your issue" required />
                </div>
                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Please provide detailed information about your issue..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 h-12 text-lg">
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Resources</h2>
            <p className="text-lg text-gray-600">More ways to get help and stay informed</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-semibold mb-3">Mobile App Help</h3>
                <p className="text-gray-600 mb-4">Get help directly in the app with our in-app support feature</p>
                <Button variant="outline">Download App</Button>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-xl font-semibold mb-3">User Guide</h3>
                <p className="text-gray-600 mb-4">Comprehensive guide on how to use FoodieExpress</p>
                <Button variant="outline">View Guide</Button>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">🔔</div>
                <h3 className="text-xl font-semibold mb-3">Service Updates</h3>
                <p className="text-gray-600 mb-4">Stay updated with service announcements and maintenance</p>
                <Button variant="outline">Check Status</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
