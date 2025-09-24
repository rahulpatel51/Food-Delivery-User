"use client"

import { Users, Target, Award, Heart, Zap, Globe, TrendingUp, Shield } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  const stats = [
    { number: "10M+", label: "Happy Customers", icon: <Users className="h-8 w-8" /> },
    { number: "50K+", label: "Restaurant Partners", icon: <Target className="h-8 w-8" /> },
    { number: "100+", label: "Cities Covered", icon: <Globe className="h-8 w-8" /> },
    { number: "99.9%", label: "Uptime", icon: <TrendingUp className="h-8 w-8" /> },
  ]

  const values = [
    {
      icon: <Heart className="h-12 w-12" />,
      title: "Customer First",
      description: "Every decision we make is centered around delivering the best experience to our customers.",
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Innovation",
      description: "We constantly innovate to make food delivery faster, easier, and more enjoyable.",
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Trust & Safety",
      description: "We ensure the highest standards of food safety and secure transactions.",
    },
    {
      icon: <Award className="h-12 w-12" />,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from technology to customer service.",
    },
  ]

  const milestones = [
    {
      year: "2020",
      title: "Founded",
      description: "FoodieExpress was founded with a vision to revolutionize food delivery",
    },
    { year: "2021", title: "1M Orders", description: "Reached our first million orders milestone" },
    { year: "2022", title: "50 Cities", description: "Expanded to 50 cities across India" },
    { year: "2023", title: "10M Users", description: "Crossed 10 million registered users" },
    { year: "2024", title: "Global Expansion", description: "Started international operations" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">About FoodieExpress</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              We're on a mission to connect people with their favorite food, making every meal memorable and every
              delivery exceptional.
            </p>
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
              Join Our Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4 text-orange-500">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  FoodieExpress was born from a simple idea: everyone deserves access to delicious food, delivered fast
                  and fresh. Founded in 2020 by a team of food enthusiasts and tech innovators, we set out to transform
                  the way people experience food delivery.
                </p>
                <p>
                  What started as a small startup in Mumbai has now grown into India's largest food delivery platform,
                  serving millions of customers across 100+ cities. Our journey has been driven by our commitment to
                  excellence, innovation, and putting our customers first.
                </p>
                <p>
                  Today, we're not just a food delivery company – we're a technology platform that connects restaurants,
                  delivery partners, and customers in a seamless ecosystem that benefits everyone.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
                alt="Our Story"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape the culture of our organization
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow border-0">
                <CardContent className="p-0">
                  <div className="text-orange-500 flex justify-center mb-6">{value.icon}</div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our growth story</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                      <div className="text-2xl font-bold text-orange-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10 w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 bg-gradient-to-br from-orange-50 to-red-50 border-0">
              <CardContent className="p-0">
                <div className="text-orange-500 mb-6">
                  <Target className="h-16 w-16" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To make food delivery accessible, affordable, and delightful for everyone. We strive to connect people
                  with their favorite meals while supporting local restaurants and creating opportunities for delivery
                  partners.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-0">
              <CardContent className="p-0">
                <div className="text-blue-500 mb-6">
                  <Globe className="h-16 w-16" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To become the world's most loved food delivery platform, where every meal is a celebration and every
                  delivery brings joy. We envision a future where technology seamlessly connects food lovers with
                  culinary experiences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Want to be part of our story?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of restaurants, delivery partners, and team members who are shaping the future of food
            delivery
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4">
              Join Our Team
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4"
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
