"use client"

import { Users, TrendingUp, Shield, Clock, Star, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function PartnerPage() {
  const benefits = [
    {
      icon: <TrendingUp className="h-12 w-12" />,
      title: "Increase Revenue",
      description: "Boost your sales by up to 40% with our extensive customer base and marketing support",
      stats: "Average 40% increase in revenue",
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Reach More Customers",
      description: "Access millions of food lovers across 100+ cities in India",
      stats: "10M+ active customers",
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Zero Commission Start",
      description: "Start with 0% commission for the first month and grow your business risk-free",
      stats: "0% commission for 30 days",
    },
    {
      icon: <Clock className="h-12 w-12" />,
      title: "Quick Setup",
      description: "Get your restaurant online in just 24 hours with our streamlined onboarding process",
      stats: "Live in 24 hours",
    },
  ]

  const features = [
    "Real-time order management dashboard",
    "Dedicated account manager support",
    "Marketing and promotional campaigns",
    "Analytics and business insights",
    "Flexible menu management",
    "Multiple payment options",
    "Customer feedback system",
    "Inventory management tools",
  ]

  const testimonials = [
    {
      name: "Rajesh Mehta",
      restaurant: "Mehta's Kitchen",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      quote: "FoodieExpress helped us increase our revenue by 60% in just 3 months. The support team is amazing!",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      restaurant: "Sharma's Delights",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      quote: "The platform is so easy to use and the customer reach is incredible. Best decision for our business!",
      rating: 5,
    },
    {
      name: "Amit Singh",
      restaurant: "Singh's Biryani House",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      quote:
        "Professional support, great technology, and excellent results. Highly recommend to all restaurant owners.",
      rating: 5,
    },
  ]

  const steps = [
    {
      step: "1",
      title: "Sign Up",
      description: "Fill out our simple registration form with your restaurant details",
    },
    {
      step: "2",
      title: "Verification",
      description: "Our team will verify your documents and restaurant within 24 hours",
    },
    {
      step: "3",
      title: "Menu Setup",
      description: "Upload your menu, photos, and set your prices with our easy tools",
    },
    {
      step: "4",
      title: "Go Live",
      description: "Start receiving orders and grow your business with FoodieExpress",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Partner with FoodieExpress</h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                Join 50,000+ restaurants already growing their business with India's largest food delivery platform.
                Increase your revenue, reach more customers, and scale your business.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4">
                  Start Partnership
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4"
                >
                  Download Partner App
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-lg">
                <div>
                  <div className="text-3xl font-bold">50K+</div>
                  <div className="opacity-90">Restaurant Partners</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">10M+</div>
                  <div className="opacity-90">Monthly Orders</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">100+</div>
                  <div className="opacity-90">Cities</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
                alt="Restaurant Partner"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Partner with Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of successful restaurant partners who have transformed their business with FoodieExpress
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-8">
                  <div className="text-orange-500 flex justify-center mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{benefit.description}</p>
                  <div className="text-orange-600 font-bold">{benefit.stats}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Everything You Need to Succeed</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our comprehensive platform provides all the tools and support you need to grow your restaurant business
                online.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
                alt="Restaurant Dashboard"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Get started in just 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Partners Say</h2>
            <p className="text-xl text-gray-600">Success stories from restaurant owners across India</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                  <div className="flex items-center space-x-3">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={50}
                      height={50}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.restaurant}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and our team will contact you within 24 hours
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Restaurant Partnership Application</CardTitle>
              <CardDescription>Provide your restaurant details to begin the partnership process</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="restaurantName">Restaurant Name *</Label>
                    <Input id="restaurantName" placeholder="Enter restaurant name" required />
                  </div>
                  <div>
                    <Label htmlFor="ownerName">Owner Name *</Label>
                    <Input id="ownerName" placeholder="Enter owner name" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="Enter email address" required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" placeholder="Enter phone number" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="address">Restaurant Address *</Label>
                  <Textarea id="address" placeholder="Enter complete restaurant address" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="cuisine">Cuisine Type *</Label>
                    <Input id="cuisine" placeholder="e.g., North Indian, Chinese, Italian" required />
                  </div>
                  <div>
                    <Label htmlFor="outlets">Number of Outlets</Label>
                    <Input id="outlets" type="number" placeholder="Enter number of outlets" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="experience">Tell us about your restaurant</Label>
                  <Textarea
                    id="experience"
                    placeholder="Brief description of your restaurant, specialties, experience, etc."
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-lg">
                  Submit Application
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Questions? We're Here to Help</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Our partnership team is available 24/7 to answer your questions and guide you through the process
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4">
              Call: 1800-PARTNER
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4"
            >
              Chat with Expert
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
