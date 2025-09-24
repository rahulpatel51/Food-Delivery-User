"use client"

import { TrendingUp, Clock, Shield, Star, CheckCircle, ArrowRight, Wallet } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DeliveryPartnerPage() {
  const benefits = [
    {
      icon: <TrendingUp className="h-12 w-12" />,
      title: "Earn ₹15,000-₹30,000/month",
      description: "Flexible earnings based on your availability and performance",
      stats: "Average ₹22,500/month",
    },
    {
      icon: <Clock className="h-12 w-12" />,
      title: "Flexible Working Hours",
      description: "Work when you want, as much as you want. Complete freedom!",
      stats: "Work anytime 24/7",
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Insurance Coverage",
      description: "Comprehensive insurance coverage for you and your vehicle",
      stats: "₹5 Lakh coverage",
    },
    {
      icon: <Wallet className="h-12 w-12" />,
      title: "Weekly Payouts",
      description: "Get paid every week directly to your bank account",
      stats: "Weekly payments",
    },
  ]

  const requirements = [
    "Age between 18-50 years",
    "Valid driving license",
    "Own vehicle (bike/scooter)",
    "Smartphone with internet",
    "Aadhaar card",
    "Bank account details",
    "Vehicle registration papers",
    "Vehicle insurance",
  ]

  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Thane",
    "Bhopal",
    "Visakhapatnam",
  ]

  const testimonials = [
    {
      name: "Rahul Kumar",
      city: "Mumbai",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      quote: "I earn ₹25,000 per month working just 6 hours a day. Best part-time job ever!",
      rating: 5,
      earnings: "₹25,000/month",
    },
    {
      name: "Amit Singh",
      city: "Delhi",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      quote: "Flexible timings helped me balance my studies and earn good money.",
      rating: 5,
      earnings: "₹18,000/month",
    },
    {
      name: "Suresh Patel",
      city: "Bangalore",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      quote: "Great support team and instant payments. Highly recommend!",
      rating: 5,
      earnings: "₹28,000/month",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Become a Delivery Partner</h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                Join 100,000+ delivery partners earning flexible income with FoodieExpress. Deliver food, earn money,
                and be your own boss!
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
                  Start Earning Today
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4"
                >
                  Download Partner App
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-lg">
                <div>
                  <div className="text-3xl font-bold">100K+</div>
                  <div className="opacity-90">Active Partners</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">₹22K</div>
                  <div className="opacity-90">Avg Monthly Earning</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">100+</div>
                  <div className="opacity-90">Cities</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop"
                alt="Delivery Partner"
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Deliver with FoodieExpress?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join the largest delivery network in India and enjoy unmatched benefits
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-8">
                  <div className="text-blue-500 flex justify-center mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{benefit.description}</p>
                  <div className="text-blue-600 font-bold">{benefit.stats}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Simple Requirements</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Getting started is easy! Just meet these basic requirements and you're ready to start earning.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop"
                alt="Delivery Requirements"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">Real earnings from real delivery partners</p>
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
                  <div className="flex items-center justify-between">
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
                        <p className="text-sm text-gray-500">{testimonial.city}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">{testimonial.earnings}</p>
                      <p className="text-xs text-gray-500">Monthly Earning</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Start Earning?</h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and start your delivery partner journey today!
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Delivery Partner Registration</CardTitle>
              <CardDescription>Join thousands of delivery partners earning with FoodieExpress</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input id="fullName" placeholder="Enter your full name" required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" placeholder="Enter phone number" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="Enter email address" required />
                  </div>
                  <div>
                    <Label htmlFor="age">Age *</Label>
                    <Input id="age" type="number" placeholder="Enter your age" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your city" />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city} value={city.toLowerCase()}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="vehicle">Vehicle Type *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vehicle type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bike">Bike/Motorcycle</SelectItem>
                        <SelectItem value="scooter">Scooter</SelectItem>
                        <SelectItem value="bicycle">Bicycle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Textarea id="address" placeholder="Enter your complete address" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="license">Driving License Number *</Label>
                    <Input id="license" placeholder="Enter license number" required />
                  </div>
                  <div>
                    <Label htmlFor="aadhaar">Aadhaar Number *</Label>
                    <Input id="aadhaar" placeholder="Enter Aadhaar number" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="experience">Previous Delivery Experience (Optional)</Label>
                  <Textarea
                    id="experience"
                    placeholder="Tell us about any previous delivery or driving experience"
                    rows={3}
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 h-12 text-lg">
                  Submit Application
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Earning Today!</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Download the FoodieExpress Partner app and start accepting delivery requests in your area
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
              Download Partner App
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4"
            >
              Call: 1800-DELIVERY
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
