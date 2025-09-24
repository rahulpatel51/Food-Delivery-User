"use client"

import { Building, Users, Shield, CheckCircle, ArrowRight, Zap } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function BusinessPage() {
  const solutions = [
    {
      icon: <Building className="h-12 w-12" />,
      title: "Corporate Catering",
      description: "Bulk orders for office events, meetings, and employee meals with special pricing",
      features: ["Bulk discounts", "Scheduled deliveries", "Invoice billing", "Dedicated support"],
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Employee Benefits",
      description: "Provide meal allowances and food benefits to your employees through our platform",
      features: ["Meal vouchers", "Employee accounts", "Usage tracking", "Tax benefits"],
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "API Integration",
      description: "Integrate our food delivery services directly into your business applications",
      features: ["REST APIs", "Real-time tracking", "Custom integration", "Technical support"],
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Enterprise Security",
      description: "Enterprise-grade security and compliance for your business food orders",
      features: ["Data encryption", "Compliance reports", "Secure payments", "Privacy protection"],
    },
  ]

  const benefits = [
    "Save up to 30% on bulk orders",
    "Dedicated account manager",
    "Priority customer support",
    "Flexible payment terms",
    "Custom invoicing solutions",
    "Real-time order tracking",
    "Employee meal management",
    "Detailed analytics and reports",
  ]

  const testimonials = [
    {
      company: "TechCorp Solutions",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      quote: "FoodieExpress Business has transformed our office catering. Great service and significant cost savings!",
      person: "Rajesh Kumar, HR Director",
      savings: "30% cost reduction",
    },
    {
      company: "InnovateLabs",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      quote: "The employee meal benefit program has boosted our team satisfaction significantly.",
      person: "Priya Sharma, Operations Manager",
      savings: "95% employee satisfaction",
    },
    {
      company: "StartupHub",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      quote: "API integration was seamless. Now our employees can order directly from our internal portal.",
      person: "Amit Singh, CTO",
      savings: "50% time saved",
    },
  ]

  const plans = [
    {
      name: "Starter",
      price: "₹999",
      period: "/month",
      description: "Perfect for small businesses",
      features: ["Up to 50 orders/month", "5% bulk discount", "Email support", "Basic analytics", "Standard delivery"],
      popular: false,
    },
    {
      name: "Professional",
      price: "₹2,999",
      period: "/month",
      description: "Ideal for growing companies",
      features: [
        "Up to 200 orders/month",
        "15% bulk discount",
        "Priority support",
        "Advanced analytics",
        "Scheduled deliveries",
        "Dedicated account manager",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations",
      features: [
        "Unlimited orders",
        "30% bulk discount",
        "24/7 phone support",
        "Custom integrations",
        "API access",
        "White-label solutions",
        "Custom billing",
      ],
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">FoodieExpress for Business</h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                Streamline your corporate food needs with our comprehensive business solutions. From employee meals to
                corporate events, we've got you covered.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4">
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4"
                >
                  Schedule Demo
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-lg">
                <div>
                  <div className="text-3xl font-bold">5000+</div>
                  <div className="opacity-90">Business Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">30%</div>
                  <div className="opacity-90">Cost Savings</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">24/7</div>
                  <div className="opacity-90">Support</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=500&fit=crop"
                alt="Business Solutions"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Business Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive food delivery solutions tailored for your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-8">
                  <div className="text-indigo-500 mb-6">{solution.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{solution.description}</p>
                  <div className="space-y-2">
                    {solution.features.map((feature, idx) => (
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

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose FoodieExpress Business?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Join thousands of businesses that trust us for their corporate food needs. Experience unmatched service
                and significant cost savings.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=500&fit=crop"
                alt="Business Benefits"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
            <p className="text-xl text-gray-600">Flexible pricing plans designed for businesses of all sizes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative hover:shadow-lg transition-shadow ${plan.popular ? "border-2 border-indigo-500" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.popular ? "bg-indigo-500 hover:bg-indigo-600" : "bg-gray-900 hover:bg-gray-800"}`}
                  >
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by Leading Companies</h2>
            <p className="text-xl text-gray-600">See what our business clients say about us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Image
                      src={testimonial.logo || "/placeholder.svg"}
                      alt={testimonial.company}
                      width={60}
                      height={60}
                      className="rounded-lg mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.company}</h4>
                      <p className="text-green-600 font-medium">{testimonial.savings}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                  <p className="text-sm text-gray-500">— {testimonial.person}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Transform Your Business?</h2>
            <p className="text-xl text-gray-600">
              Get in touch with our business solutions team for a customized proposal
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Business Inquiry</CardTitle>
              <CardDescription>Tell us about your business needs and we'll create a custom solution</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input id="companyName" placeholder="Enter company name" required />
                  </div>
                  <div>
                    <Label htmlFor="contactPerson">Contact Person *</Label>
                    <Input id="contactPerson" placeholder="Enter contact person name" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Business Email *</Label>
                    <Input id="email" type="email" placeholder="Enter business email" required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" placeholder="Enter phone number" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="employees">Number of Employees</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employee count" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10</SelectItem>
                        <SelectItem value="11-50">11-50</SelectItem>
                        <SelectItem value="51-200">51-200</SelectItem>
                        <SelectItem value="201-500">201-500</SelectItem>
                        <SelectItem value="500+">500+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="industry">Industry</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="requirements">Business Requirements</Label>
                  <Textarea
                    id="requirements"
                    placeholder="Tell us about your specific food delivery needs, expected order volume, etc."
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full bg-indigo-500 hover:bg-indigo-600 h-12 text-lg">
                  Submit Inquiry
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of businesses already saving time and money with FoodieExpress Business solutions
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4">
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4"
            >
              Call: 1800-BUSINESS
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
