"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Search, Star, Clock, MapPin, SlidersHorizontal, Bike, Shield, Zap } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"

interface Restaurant {
  id: string
  name: string
  image: string
  rating: number
  deliveryTime: string
  cuisine: string[]
  distance: string
  offer?: string
  promoted?: boolean
  deliveryFee: number
  priceRange: "₹" | "₹₹" | "₹₹₹"
  isVeg?: boolean
}

export default function RestaurantsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([])
  const [selectedRating, setSelectedRating] = useState([0])
  const [selectedPriceRange, setSelectedPriceRange] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("relevance")
  const [isVegOnly, setIsVegOnly] = useState(false)
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch("http://localhost:5000/api/restaurants")
        if (!response.ok) {
          throw new Error("Failed to fetch restaurants")
        }

        const data = await response.json()
        console.log("API Response:", data)

        let restaurantsArray: any[] = []

        if (data.success && data.data?.restaurants) {
          restaurantsArray = data.data.restaurants
        } else if (Array.isArray(data)) {
          restaurantsArray = data
        } else if (data.restaurants) {
          restaurantsArray = data.restaurants
        } else if (data.data) {
          restaurantsArray = data.data
        } else {
          throw new Error("Invalid API response format")
        }

        const transformedRestaurants = restaurantsArray.map((restaurant: any) => ({
          id: restaurant._id || restaurant.id || Math.random().toString(36).substr(2, 9),
          name: restaurant.name || "Unknown Restaurant",
          image: restaurant.logo_url || restaurant.banner_url ||  restaurant.image || "/placeholder.svg",
          rating: restaurant.rating || 0,
          deliveryTime: restaurant.delivery_info?.time_min 
            ? `${restaurant.delivery_info.time_min}-${restaurant.delivery_info.time_min + 10} mins`
            : restaurant.deliveryTime || "30-40 mins",
          cuisine: Array.isArray(restaurant.cuisine_types)
            ? restaurant.cuisine_types
            : Array.isArray(restaurant.cuisine)
              ? restaurant.cuisine
              : [restaurant.cuisine || "Food"],
          distance: restaurant.distance || "1.5 km",
          offer: restaurant.offer,
          promoted: restaurant.is_promoted || restaurant.promoted || false,
          deliveryFee: restaurant.delivery_info?.fee ?? restaurant.deliveryFee ?? 30,
          priceRange: restaurant.price_range?.level || restaurant.priceRange || "100 - 500",
          isVeg: restaurant.is_pure_veg || restaurant.isVeg || false,
        }))

        setRestaurants(transformedRestaurants)
      } catch (err) {
        console.error("Error fetching restaurants:", err)
        setError("Failed to load restaurants. Please try again later.")
        setRestaurants(getSampleRestaurants())
      } finally {
        setLoading(false)
      }
    }

    fetchRestaurants()
  }, [])

  const getSampleRestaurants = (): Restaurant[] => {
    return [
      {
        id: "1",
        name: "Domino's Pizza",
        image: "/images/pizza.jpg",
        rating: 4.3,
        deliveryTime: "25-30 mins",
        cuisine: ["Pizza", "Italian"],
        distance: "1.2 km",
        offer: "50% OFF up to ₹100",
        promoted: true,
        deliveryFee: 29,
        priceRange: "₹₹",
      },
      {
        id: "2",
        name: "McDonald's",
        image: "/images/burger.jpg",
        rating: 4.1,
        deliveryTime: "20-25 mins",
        cuisine: ["Burger", "Fast Food"],
        distance: "0.8 km",
        offer: "Buy 1 Get 1 Free",
        deliveryFee: 25,
        priceRange: "₹₹",
      },
      {
        id: "3",
        name: "KFC",
        image: "/images/chicken.jpg",
        rating: 4.0,
        deliveryTime: "30-35 mins",
        cuisine: ["Chicken", "Fast Food"],
        distance: "2.1 km",
        deliveryFee: 35,
        priceRange: "₹₹",
      },
      {
        id: "4",
        name: "Subway",
        image: "/images/sandwich.jpg",
        rating: 4.2,
        deliveryTime: "15-20 mins",
        cuisine: ["Healthy", "Sandwich"],
        distance: "1.5 km",
        offer: "20% OFF",
        deliveryFee: 20,
        priceRange: "₹₹",
        isVeg: true,
      },
    ]
  }

  const cuisines = Array.from(new Set(restaurants.flatMap((r) => r.cuisine))).sort()
  const priceRanges = ["₹", "₹₹", "₹₹₹"]

  const sortOptions = [
    { value: "relevance", label: "Relevance" },
    { value: "rating", label: "Rating" },
    { value: "deliveryTime", label: "Delivery Time" },
    { value: "distance", label: "Distance" },
    { value: "priceRange", label: "Price Range" },
  ]

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCuisine = selectedCuisines.length === 0 || 
      restaurant.cuisine.some(c => selectedCuisines.includes(c))

    const matchesRating = restaurant.rating >= selectedRating[0]
    const matchesPriceRange = selectedPriceRange.length === 0 || 
      selectedPriceRange.includes(restaurant.priceRange)
    const matchesVeg = !isVegOnly || restaurant.isVeg

    return matchesSearch && matchesCuisine && matchesRating && matchesPriceRange && matchesVeg
  })

  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    switch (sortBy) {
      case "rating": return b.rating - a.rating
      case "deliveryTime": 
        return parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
      case "distance": 
        return parseFloat(a.distance) - parseFloat(b.distance)
      case "priceRange": 
        return a.priceRange.length - b.priceRange.length
      default: return 0
    }
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading restaurants...</p>
        </div>
      </div>
    )
  }

  if (error && restaurants.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-6 max-w-md">
          <div className="text-red-500 mb-4 text-4xl">⚠️</div>
          <h2 className="text-xl font-semibold mb-2">Error Loading Restaurants</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()} className="bg-orange-500 hover:bg-orange-600">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        cart={[]} // Provide actual cart data if available
        isAuthenticated={false} // Set to actual authentication state
        user={null} // Provide user object if available
        handleLogout={() => { } } // Provide actual logout handler
        searchQuery={""} setSearchQuery={function (query: string): void {
          throw new Error("Function not implemented.")
        } } searchHistory={[]} setSearchHistory={function (history: string[]): void {
          throw new Error("Function not implemented.")
        } } showSearchSuggestions={false} setShowSearchSuggestions={function (show: boolean): void {
          throw new Error("Function not implemented.")
        } }        // Add other required props with default or mock values as needed
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-500 to-red-500 text-white py-16 md:py-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Discover Amazing Restaurants</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Order from your favorite local restaurants with fast delivery
            </p>
            
            <div className="flex justify-center mb-10">
              <div className="relative w-full max-w-xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search restaurants, cuisines..."
                  className="pl-12 pr-4 py-6 text-base rounded-full shadow-lg border-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Bike className="h-5 w-5 mr-2" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Shield className="h-5 w-5 mr-2" />
                <span>Safe & Hygienic</span>
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Zap className="h-5 w-5 mr-2" />
                <span>Best Offers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center space-x-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex items-center">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filter Options</SheetTitle>
                  <SheetDescription>Refine your restaurant search</SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Cuisines</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {cuisines.map((cuisine) => (
                        <div key={cuisine} className="flex items-center space-x-2">
                          <Checkbox
                            id={`cuisine-${cuisine}`}
                            checked={selectedCuisines.includes(cuisine)}
                            onCheckedChange={(checked) => {
                              setSelectedCuisines(
                                checked 
                                  ? [...selectedCuisines, cuisine] 
                                  : selectedCuisines.filter(c => c !== cuisine)
                              )
                            }}
                          />
                          <label htmlFor={`cuisine-${cuisine}`} className="text-sm">
                            {cuisine}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Minimum Rating</h3>
                    <Slider
                      value={selectedRating}
                      onValueChange={setSelectedRating}
                      max={5}
                      min={0}
                      step={0.5}
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>0</span>
                      <span>{selectedRating[0]}+ ⭐</span>
                      <span>5</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Price Range</h3>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <div key={range} className="flex items-center space-x-2">
                          <Checkbox
                            id={`price-${range}`}
                            checked={selectedPriceRange.includes(range)}
                            onCheckedChange={(checked) => {
                              setSelectedPriceRange(
                                checked
                                  ? [...selectedPriceRange, range]
                                  : selectedPriceRange.filter(p => p !== range)
                              )
                            }}
                          />
                          <label htmlFor={`price-${range}`} className="text-sm">
                            {range}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="veg-only"
                      checked={isVegOnly}
                      onCheckedChange={(checked) => setIsVegOnly(!!checked)}
                    />
                    <label htmlFor="veg-only" className="text-sm font-medium">
                      Vegetarian Only
                    </label>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSelectedCuisines([])
                      setSelectedRating([0])
                      setSelectedPriceRange([])
                      setIsVegOnly(false)
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {selectedCuisines.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedCuisines.map(cuisine => (
                  <Badge key={cuisine} className="flex items-center">
                    {cuisine}
                    <button 
                      onClick={() => setSelectedCuisines(selectedCuisines.filter(c => c !== cuisine))}
                      className="ml-2"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-label="Sort restaurants"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">
            {sortedRestaurants.length} Restaurants Available
          </h2>
          <p className="text-gray-600">
            {filteredRestaurants.length !== restaurants.length && (
              `Filtered from ${restaurants.length} restaurants`
            )}
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="text-yellow-500">⚠️</span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  {error} Showing sample data for demonstration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Restaurant Grid */}
        {sortedRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedRestaurants.map((restaurant) => (
              <Link key={restaurant.id} href={`/restaurant/${restaurant.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                  <div className="relative aspect-video">
                    <Image
                      src={restaurant.image}
                      alt={restaurant.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {restaurant.promoted && (
                      <Badge className="absolute top-2 left-2 bg-orange-500">
                        Promoted
                      </Badge>
                    )}
                    {restaurant.offer && (
                      <Badge className="absolute bottom-2 left-2 bg-blue-600">
                        {restaurant.offer}
                      </Badge>
                    )}
                    {restaurant.isVeg && (
                      <Badge className="absolute top-2 right-2 bg-green-500">
                        Veg
                      </Badge>
                    )}
                    <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
                      <div className="flex items-center px-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm font-medium">
                          {restaurant.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg line-clamp-1">
                        {restaurant.name}
                      </h3>
                      <span className="text-sm text-gray-500">
                        {restaurant.priceRange}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-1">
                      {restaurant.cuisine.join(", ")}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{restaurant.distance}</span>
                      </div>
                    </div>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="text-sm">
                        {restaurant.deliveryFee === 0 ? (
                          <span className="text-green-600">Free delivery</span>
                        ) : (
                          `Delivery: ₹${restaurant.deliveryFee}`
                        )}
                      </span>
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                        Order Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No restaurants found
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Try adjusting your search or filters to find what you're looking for
            </p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedCuisines([])
                setSelectedRating([0])
                setSelectedPriceRange([])
                setIsVegOnly(false)
              }}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}