"use client"

import { useState } from "react"
import { Copy, Clock, Gift, Percent, Tag, Check, Search, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"

interface Offer {
  id: string
  title: string
  description: string
  code: string
  discount: string
  minOrder: number
  maxDiscount: number
  validUntil: string
  image: string
  type: "percentage" | "flat" | "freebie"
  category: "all" | "pizza" | "burger" | "chinese" | "desserts"
  terms: string[]
  isUsed?: boolean
}

export default function OffersPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const offers: Offer[] = [
    {
      id: "1",
      title: "50% OFF",
      description: "Get 50% off on your first order with FEASTO",
      code: "FIRST50",
      discount: "50% OFF",
      minOrder: 199,
      maxDiscount: 100,
      validUntil: "31 Dec 2024",
      image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=300&h=200&fit=crop",
      type: "percentage",
      category: "all",
      terms: [
        "Valid on minimum order of ₹199",
        "Maximum discount ₹100",
        "Valid for new users only",
        "Cannot be combined with other offers",
      ],
    },
    {
      id: "2",
      title: "Free Delivery",
      description: "Free delivery on orders above ₹299",
      code: "FREEDEL",
      discount: "Free Delivery",
      minOrder: 299,
      maxDiscount: 50,
      validUntil: "15 Jan 2025",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop",
      type: "freebie",
      category: "all",
      terms: [
        "Valid on minimum order of ₹299",
        "Free delivery worth up to ₹50",
        "Valid for all users",
        "Applicable on all restaurants",
      ],
    },
    {
      id: "3",
      title: "₹100 OFF",
      description: "Flat ₹100 off on pizza orders",
      code: "PIZZA100",
      discount: "₹100 OFF",
      minOrder: 399,
      maxDiscount: 100,
      validUntil: "20 Jan 2025",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop",
      type: "flat",
      category: "pizza",
      terms: [
        "Valid on minimum order of ₹399",
        "Flat ₹100 discount",
        "Valid on pizza orders only",
        "Valid till 20 Jan 2025",
      ],
    },
    {
      id: "4",
      title: "Buy 1 Get 1",
      description: "Buy 1 Get 1 free on burgers",
      code: "BURGER1",
      discount: "BOGO",
      minOrder: 199,
      maxDiscount: 200,
      validUntil: "25 Jan 2025",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop",
      type: "freebie",
      category: "burger",
      terms: [
        "Valid on minimum order of ₹199",
        "Buy 1 Get 1 free on selected burgers",
        "Valid on burger orders only",
        "Lower priced item will be free",
      ],
    },
    {
      id: "5",
      title: "30% OFF",
      description: "30% off on Chinese cuisine",
      code: "CHINESE30",
      discount: "30% OFF",
      minOrder: 249,
      maxDiscount: 150,
      validUntil: "28 Jan 2025",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&h=200&fit=crop",
      type: "percentage",
      category: "chinese",
      terms: [
        "Valid on minimum order of ₹249",
        "Maximum discount ₹150",
        "Valid on Chinese cuisine only",
        "Valid for all users",
      ],
    },
    {
      id: "6",
      title: "Weekend Special",
      description: "Extra 25% off on weekends",
      code: "WEEKEND25",
      discount: "25% OFF",
      minOrder: 299,
      maxDiscount: 125,
      validUntil: "31 Jan 2025",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop",
      type: "percentage",
      category: "all",
      terms: [
        "Valid on minimum order of ₹299",
        "Maximum discount ₹125",
        "Valid on weekends only (Sat-Sun)",
        "Valid for all restaurants",
      ],
    },
  ]

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    toast({
      title: "Code Copied!",
      description: `Offer code ${code} has been copied to clipboard`,
    })
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const getOfferIcon = (type: string) => {
    switch (type) {
      case "percentage":
        return <Percent className="h-5 w-5" />
      case "flat":
        return <Tag className="h-5 w-5" />
      case "freebie":
        return <Gift className="h-5 w-5" />
      default:
        return <Percent className="h-5 w-5" />
    }
  }

  const filteredOffers = offers.filter((offer) => {
    const matchesTab = activeTab === "all" || offer.category === activeTab
    const matchesSearch =
      offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.code.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Exclusive Offers</h1>
          <p className="text-xl mb-8 opacity-90">Save big on your favorite food with our special deals</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Gift className="h-4 w-4 mr-1" />
              Special Discounts
            </Badge>
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Percent className="h-4 w-4 mr-1" />
              Up to 50% OFF
            </Badge>
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Clock className="h-4 w-4 mr-1" />
              Limited Time
            </Badge>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-8">
        {/* Search and Filter */}
        <div className="mb-8 bg-white rounded-xl shadow-md p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search offers, codes, or restaurants..."
                  className="pl-10 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <Button variant="outline" className="flex items-center space-x-2 h-12">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-5 bg-gray-100">
            <TabsTrigger value="all" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              All
            </TabsTrigger>
            <TabsTrigger value="pizza" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Pizza
            </TabsTrigger>
            <TabsTrigger value="burger" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Burger
            </TabsTrigger>
            <TabsTrigger value="chinese" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Chinese
            </TabsTrigger>
            <TabsTrigger value="desserts" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Desserts
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOffers.map((offer) => (
                <Card key={offer.id} className="overflow-hidden hover:shadow-lg transition-shadow border-0 shadow-sm">
                  <div className="relative">
                    <Image
                      src={offer.image || "/placeholder.svg"}
                      alt={offer.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 left-3 bg-orange-500 text-white flex items-center space-x-1">
                      {getOfferIcon(offer.type)}
                      <span>{offer.discount}</span>
                    </Badge>
                    {offer.isUsed && (
                      <Badge className="absolute top-3 right-3 bg-green-500 text-white">Used</Badge>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{offer.title}</CardTitle>
                    <CardDescription>{offer.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Offer Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Min Order</p>
                          <p className="font-semibold">₹{offer.minOrder}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Valid Until</p>
                          <p className="font-semibold">{offer.validUntil}</p>
                        </div>
                      </div>

                      {/* Offer Code */}
                      <div className="flex items-center space-x-2 p-3 bg-orange-50 rounded-lg border-2 border-dashed border-orange-300">
                        <code className="flex-1 font-mono font-semibold text-lg text-orange-700">{offer.code}</code>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyCode(offer.code)}
                          className="flex items-center space-x-1 border-orange-300 hover:bg-orange-100"
                        >
                          {copiedCode === offer.code ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                          <span>{copiedCode === offer.code ? "Copied" : "Copy"}</span>
                        </Button>
                      </div>

                      {/* Terms & Conditions */}
                      <div>
                        <h4 className="font-medium mb-2">Terms & Conditions:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {offer.terms.slice(0, 2).map((term, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <span className="text-orange-500 mt-1">•</span>
                              <span>{term}</span>
                            </li>
                          ))}
                        </ul>
                        {offer.terms.length > 2 && (
                          <Button variant="link" className="p-0 h-auto text-sm text-orange-600">
                            View all terms
                          </Button>
                        )}
                      </div>

                      {/* Action Button */}
                      <Link href="/">
                        <Button className="w-full bg-orange-500 hover:bg-orange-600" disabled={offer.isUsed}>
                          {offer.isUsed ? "Already Used" : "Use This Offer"}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredOffers.length === 0 && (
              <Card className="border-0 shadow-sm">
                <CardContent className="text-center py-16">
                  <Gift className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No offers found</h3>
                  <p className="text-gray-500 mb-4">We couldn't find any offers matching your search</p>
                  <Button variant="outline" onClick={() => {
                    setSearchQuery("")
                    setActiveTab("all")
                  }}>
                    Clear filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* How to Use Section */}
        <Card className="mt-12 border-0 shadow-sm">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-t-xl">
            <CardTitle className="text-center">How to use these offers?</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-xl font-bold">1</span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Copy the code</h3>
                <p className="text-gray-600">Click on the copy button to save the offer code</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-xl font-bold">2</span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Add items to cart</h3>
                <p className="text-gray-600">Browse our menu and add delicious items to your cart</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-xl font-bold">3</span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Apply at checkout</h3>
                <p className="text-gray-600">Paste the code during checkout to enjoy your discount</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}