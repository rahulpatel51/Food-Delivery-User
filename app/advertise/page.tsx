"use client"

import { Target, Eye, BarChart, CheckCircle, ArrowRight, Megaphone } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdvertisePage() {
  const adFormats = [
    {
      icon: <Target className="h-12 w-12" />,
      title: "Sponsored Listings",
      description: "Get your restaurant featured at the top of search results and category pages",
      reach: "10M+ monthly views",
      ctr: "15% higher CTR",
    },
    {
      icon: <Eye className="h-12 w-12" />,
      title: "Banner Ads",
      description: "Display eye-catching banners on our homepage and high-traffic pages",
      reach: "25M+ impressions/month",
      ctr: "3.5% average CTR",
    },
    {
      icon: <Megaphone className="h-12 w-12" />,
      title: "Push Notifications",
      description: "Send targeted notifications to users in your delivery area",
      reach: "5M+ active users",
      ctr: "12% open rate",
    },
    {
      icon: <BarChart className="h-12 w-12" />,
      title: "Email Marketing",
      description: "Reach customers through our newsletter and promotional emails",
      reach: "8M+ subscribers",
      ctr: "8% click rate",
    },
  ]

  const benefits = [
    "Reach 10M+ food lovers across India",
    "Advanced targeting by location, cuisine, and behavior",
    "Real-time analytics and performance tracking",
    "Flexible budget options starting from ₹5,000",
    "Dedicated account manager support",
    "A/B testing for optimal performance",
    "Integration with restaurant dashboard",
    "ROI-focused campaign optimization",
  ]

  const stats = [
    { number: "10M+", label: "Monthly Active Users" },
    { number: "25M+", label: "Monthly Page Views" },
    { number: "100+", label: "Cities Covered" },
    { number: "50K+", label: "Restaurant Partners" },
  ]

  const caseStudies = [
    {
      restaurant: "Pizza Palace",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop",
      challenge: "Low visibility in competitive market",
      solution: "Sponsored listings + banner ads campaign",
      results: "300% increase in orders, 150% ROI",
      quote: "FoodieExpress advertising helped us triple our online orders in just 2 months!",
    },
    {
      restaurant: "Biryani House",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=300&h=200&fit=crop",
      challenge: "Expanding to new locations",
      solution: "Geo-targeted push notifications",
      results: "250% increase in new customer acquisition",
      quote: "The targeted advertising helped us successfully launch in 3 new cities.",
    },
    {
      restaurant: "Healthy Bites",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop",
      challenge: "Promoting healthy food options",
      solution: "Email marketing + sponsored content",
      results: "180% increase in health-conscious customers",
      quote: "Perfect platform to reach customers who care about healthy eating.",
    },
  ]

  const packages = [
    {
      name: "Starter",
      price: "₹5,000",
      period: "/month",
      description: "Perfect for new restaurants",
      features: ["Sponsored listings", "Basic analytics", "Email support", "1 campaign active", "Local targeting"],
      popular: false,
    },
    {
      name: "Growth",
      price: "₹15,000",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "All Starter features",
        "Banner ads",
        "Push notifications",
        "Advanced analytics",
        "3 campaigns active",
        "A/B testing",
        "Phone support",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "₹35,000",
      period: "/month",
      description: "For established restaurants",
      features: [
        "All Growth features",
        "Email marketing",
        "Priority placement",
        "Custom creatives",
        "Unlimited campaigns",
        "Dedicated manager",
        "24/7 support",
      ],
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Advertise with FoodieExpress</h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                Reach millions of hungry customers across India. Boost your restaurant's visibility and drive more
                orders with our powerful advertising platform.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4">
                  Start Advertising
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4"
                >
                  View Case Studies
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-2xl md:text-3xl font-bold">{stat.number}</div>
                    <div className="text-sm opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=500&fit=crop"
                alt="Advertising Dashboard"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ad Formats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Advertising Formats</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from multiple advertising formats to reach your target audience effectively
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {adFormats.map((format, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-8">
                  <div className="text-purple-500 mb-6">{format.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3">{format.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{format.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className="font-bold text-purple-600">{format.reach}</div>
                      <div className="text-sm text-gray-600">Reach</div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className="font-bold text-purple-600">{format.ctr}</div>
                      <div className="text-sm text-gray-600">Performance</div>
                    </div>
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
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Advertise with Us?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Join thousands of successful restaurants that have grown their business through our advertising
                platform. Get access to India's largest food delivery audience.
              </p>
              <div className="grid grid-cols-1 gap-4">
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
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=500&fit=crop"
                alt="Advertising Benefits"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">Real results from restaurants that advertised with us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.restaurant}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">{study.restaurant}</h3>
                  <div className="space-y-3 mb-4">
                    <div>
                      <span className="font-medium text-gray-700">Challenge: </span>
                      <span className="text-gray-600">{study.challenge}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Solution: </span>
                      <span className="text-gray-600">{study.solution}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Results: </span>
                      <span className="text-green-600 font-medium">{study.results}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{study.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Advertising Packages</h2>
            <p className="text-xl text-gray-600">Choose the perfect package for your advertising needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`relative hover:shadow-lg transition-shadow ${pkg.popular ? "border-2 border-purple-500" : ""}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{pkg.price}</span>
                    <span className="text-gray-500">{pkg.period}</span>
                  </div>
                  <CardDescription className="mt-2">{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${pkg.popular ? "bg-purple-500 hover:bg-purple-600" : "bg-gray-900 hover:bg-gray-800"}`}
                  >
                    Get Started
                  </Button>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Start Advertising?</h2>
            <p className="text-xl text-gray-600">
              Get in touch with our advertising team to create a custom campaign for your restaurant
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Advertising Inquiry</CardTitle>
              <CardDescription>Tell us about your advertising goals and we'll create a custom proposal</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="restaurantName">Restaurant Name *</Label>
                    <Input id="restaurantName" placeholder="Enter restaurant name" required />
                  </div>
                  <div>
                    <Label htmlFor="contactPerson">Contact Person *</Label>
                    <Input id="contactPerson" placeholder="Enter contact person name" required />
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="budget">Monthly Budget</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5000-15000">₹5,000 - ₹15,000</SelectItem>
                        <SelectItem value="15000-35000">₹15,000 - ₹35,000</SelectItem>
                        <SelectItem value="35000-75000">₹35,000 - ₹75,000</SelectItem>
                        <SelectItem value="75000+">₹75,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="adFormat">Interested Ad Format</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select ad format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sponsored">Sponsored Listings</SelectItem>
                        <SelectItem value="banner">Banner Ads</SelectItem>
                        <SelectItem value="push">Push Notifications</SelectItem>
                        <SelectItem value="email">Email Marketing</SelectItem>
                        <SelectItem value="all">All Formats</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="goals">Advertising Goals</Label>
                  <Textarea
                    id="goals"
                    placeholder="Tell us about your advertising objectives, target audience, and expected outcomes"
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full bg-purple-500 hover:bg-purple-600 h-12 text-lg">
                  Submit Inquiry
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-500 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Growing Your Business Today!</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of restaurants already growing their business with FoodieExpress advertising
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4">
              Create Campaign
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4"
            >
              Call: 1800-ADVERTISE
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
