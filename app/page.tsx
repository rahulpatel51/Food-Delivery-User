"use client"

import { useState, useEffect } from "react"
import {
  Search,
  MapPin,
  Star,
  Clock,
  Bike,
  ArrowRight,
  Shield,
  Zap,
  Award,
  Users,
  TrendingUp,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  restaurant: string
  image: string
}

interface Restaurant {
  _id: string
  name: string
  banner_url: string
  logo_url: string
  gallery_images: Array<{ url: string }>
  rating: number
  delivery_time_min: number
  cuisine_types: string[]
  price_range: {
    level: string
  }
  delivery_info: {
    fee: number
    time_min: number
  }
  status: string
  slug: string
  is_featured?: boolean
  offer?: string
}

interface MenuCategory {
  _id: string
  name: string
  image_url: string
  restaurant_count: number
  item_count: number
  sample_items: {
    _id: string
    name: string
    price: number
    image_url: string
    restaurant: {
      name: string
      slug: string
    }
  }[]
}

interface HeroSlide {
  title: string
  subtitle: string
  image: string
  cta: string
}

export default function HomePage() {
  // State management
  const [cart, setCart] = useState<CartItem[]>([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [currentSlide, setCurrentSlide] = useState(0)
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [categories, setCategories] = useState<MenuCategory[]>([])
  const [loading, setLoading] = useState({
    restaurants: true,
    categories: true
  })

  // Hero slides with direct image URLs
  const heroSlides: HeroSlide[] = [
    {
      title: "Order food online from your favourite restaurants",
      subtitle: "Get your food delivered in 30 minutes or less",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      cta: "Order Now",
    },
    {
      title: "Fresh ingredients, delivered fast",
      subtitle: "Quality food from top-rated restaurants near you",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
      cta: "Explore Menu",
    },
    {
      title: "Special offers just for you",
      subtitle: "Save up to 50% on your favorite meals",
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1198&q=80",
      cta: "View Offers",
    },
  ]

  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Lightning Fast Delivery",
      description: "Get your food delivered in 30 minutes or less",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safe & Secure",
      description: "100% secure payments and contactless delivery",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Quality Assured",
      description: "Only the best restaurants and fresh ingredients",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "24/7 Support",
      description: "Round the clock customer support for you",
    },
  ]

  const stats = [
    { number: "10M+", label: "Happy Customers" },
    { number: "50K+", label: "Restaurant Partners" },
    { number: "100+", label: "Cities Covered" },
    { number: "99.9%", label: "Uptime" },
  ]

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch restaurants
        const restaurantsRes = await fetch('http://localhost:5000/api/restaurants?limit=6&sort_by=rating')
        const restaurantsData = await restaurantsRes.json()
        setRestaurants(restaurantsData.data?.restaurants || [])
        
        // Fetch menu categories
        const categoriesRes = await fetch('http://localhost:5000/api/restaurants/menus/categories?limit=8')
        const categoriesData = await categoriesRes.json()
        setCategories(categoriesData.data?.categories || [])
        
        setLoading({
          restaurants: false,
          categories: false
        })
      } catch (error) {
        console.error('Failed to fetch data:', error)
        toast.error('Failed to load data. Please try again later.')
        setLoading({
          restaurants: false,
          categories: false
        })
      }
    }

    fetchData()
  }, [])

  // Check authentication status
  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated")
    const userData = localStorage.getItem("user")

    if (authStatus === "true" && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }
  }, [])

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("user")
    setIsAuthenticated(false)
    setUser(null)
    toast.success("Logged out successfully. See you again soon!")
  }

  // Calculate cart total
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  // Helper function to format delivery time
  const formatDeliveryTime = (minutes: number) => {
    const min = minutes || 30
    const max = min + 10
    return `${min}-${max} mins`
  }

  // Helper function to get featured image
  const getFeaturedImage = (restaurant: Restaurant) => {
    if (restaurant.logo_url) return restaurant.logo_url
    if (restaurant.banner_url) return restaurant.banner_url
    if (restaurant.gallery_images?.length > 0) return restaurant.gallery_images[0].url
    
    return "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cart={cart}
        isAuthenticated={isAuthenticated}
        user={user}
        handleLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchHistory={searchHistory}
        setSearchHistory={setSearchHistory}
        showSearchSuggestions={showSearchSuggestions}
        setShowSearchSuggestions={setShowSearchSuggestions}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-red-500 to-pink-500">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  {heroSlides[currentSlide].title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
                  {heroSlides[currentSlide].subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                  <Button
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                  >
                    {heroSlides[currentSlide].cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
                    <Bike className="h-5 w-5" />
                    <span>Free Delivery</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
                    <Clock className="h-5 w-5" />
                    <span>30 min delivery</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
                    <Shield className="h-5 w-5" />
                    <span>Safe & Secure</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Image
                  src={heroSlides[currentSlide].image}
                  alt="Hero Image"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl object-cover"
                  priority
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">4.8★ Rating</p>
                      <p className="text-sm text-gray-600">10M+ Orders</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Us?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're committed to delivering the best food experience with unmatched quality and service
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border-0 bg-white">
                  <CardContent className="p-0">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                What's on your mind?
              </h2>
              <p className="text-xl text-gray-600">
                Explore our wide variety of cuisines
              </p>
            </div>
            
            {loading.categories ? (
              <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="text-center">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden bg-gray-200 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
                {categories.map((category) => (
                  <Link 
                    key={category._id} 
                    href={`/menus/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    passHref
                  >
                    <div className="text-center cursor-pointer group">
                      <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden group-hover:scale-110 transition-transform shadow-lg">
                        <Image
                          src={category.image_url || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80"}
                          alt={category.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="font-medium text-gray-900 mb-1 line-clamp-1">
                        {category.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {category.restaurant_count}+ restaurants
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Restaurants Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">
                  Top restaurants near you
                </h2>
                <p className="text-xl text-gray-600">
                  Discover the best food in your area
                </p>
              </div>
              <Link href="/restaurants" passHref>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-orange-200 hover:border-orange-300"
                >
                  View All Restaurants
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {loading.restaurants ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden border-0">
                    <div className="h-56 bg-gray-200 animate-pulse"></div>
                    <CardContent className="p-6">
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-full mb-6"></div>
                      <div className="flex justify-between">
                        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {restaurants.map((restaurant) => (
                  <Link 
                    key={restaurant._id} 
                    href={`/restaurant/${ restaurant._id}`}
                    passHref
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0">
                      <div className="relative">
                        <Image
                          src={getFeaturedImage(restaurant)}
                          alt={restaurant.name}
                          width={400}
                          height={250}
                          className="w-full h-56 object-cover"
                        />
                        {restaurant.is_featured && (
                          <Badge className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1">
                            ⭐ Featured
                          </Badge>
                        )}
                        {restaurant.offer && (
                          <Badge className="absolute bottom-3 left-3 bg-blue-600 text-white px-3 py-1">
                            {restaurant.offer}
                          </Badge>
                        )}
                        <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-green-500 text-green-500" />
                            <span className="text-sm font-medium">
                              {restaurant.rating?.toFixed(1) || '4.0'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-bold text-xl mb-2 line-clamp-1">
                          {restaurant.name}
                        </h3>
                        <p className="text-gray-600 mb-3 line-clamp-1">
                          {Array.isArray(restaurant.cuisine_types) 
                            ? restaurant.cuisine_types.join(", ") 
                            : 'Multiple cuisines'}
                        </p>
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{formatDeliveryTime(restaurant.delivery_info?.time_min)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{restaurant.price_range?.level || '₹₹'}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">
                            Delivery ₹{restaurant.delivery_info?.fee || 0}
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
            )}
          </div>
        </section>

        {/* Download App Section */}
        <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Download our app for better experience
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Get exclusive offers, faster delivery, and seamless ordering experience on our mobile app
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                  <div className="bg-white/20 rounded-lg p-3 text-center hover:scale-105 transition-transform">
                    <p className="text-sm mb-1">Coming Soon</p>
                    <div className="w-40 h-12 bg-white rounded flex items-center justify-center text-black font-bold">
                      App Store
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 text-center hover:scale-105 transition-transform">
                    <p className="text-sm mb-1">Coming Soon</p>
                    <div className="w-40 h-12 bg-white rounded flex items-center justify-center text-black font-bold">
                      Google Play
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span>4.8 Rating</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>10M+ Downloads</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="relative w-full h-96 bg-white/20 rounded-3xl shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <Image
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=500&q=80"
                        alt="Mobile App Coming Soon"
                        width={600}
                        height={500}
                        className="rounded-lg object-cover"
                      />
                      <p className="mt-4 text-lg font-medium">Mobile App Coming Soon</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}