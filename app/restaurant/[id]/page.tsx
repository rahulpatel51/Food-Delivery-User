"use client"

import { useState, useEffect } from "react"
import { Star, Clock, MapPin, Heart, Plus, Minus, Share, Info, Leaf, Utensils, Package, Truck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/components/ui/use-toast"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

interface FoodItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  rating?: number
  veg: boolean
  bestseller?: boolean
  spicy?: boolean
  category: string
  dietaryPreference?: string
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  restaurant: string
  restaurantId: string
  image: string
}

interface Restaurant {
  id: string
  name: string
  description: string
  banner_url: string
  logo_url: string
  rating: number
  total_reviews: number
  address: {
    address_line_1: string
    address_line_2: string
    city: string
    state: string
    postal_code: string
    country: string
  }
  phone: string
  email: string
  cuisine_types: string[]
  price_range: {
    level: string
    min_per_person: number
    max_per_person: number
    for_two: string
  }
  delivery_info: {
    time_min: number
    time_max: number
    fee: number
    min_order: number
    radius: number
    average_time: number
  }
  opening_hours: Array<{
    day: string
    slots: Array<{
      open: string
      close: string
      type: string
    }>
  }>
  features: {
    is_pure_veg: boolean
    has_delivery: boolean
    has_takeaway: boolean
    has_dining: boolean
  }
  status: string
}

interface MenuCategory {
  id: string
  name: string
  description: string
  image_url: string | null
  items: FoodItem[]
}

interface ApiMenuCategory {
  _id: string
  name: string
  description: string
  image_url: string | null
  items: any[]
}

const initialRestaurantState: Restaurant = {
  id: "",
  name: "",
  description: "",
  banner_url: "",
  logo_url: "",
  rating: 0,
  total_reviews: 0,
  address: {
    address_line_1: "",
    address_line_2: "",
    city: "",
    state: "",
    postal_code: "",
    country: ""
  },
  phone: "",
  email: "",
  cuisine_types: [],
  price_range: {
    level: "",
    min_per_person: 0,
    max_per_person: 0,
    for_two: ""
  },
  delivery_info: {
    time_min: 0,
    time_max: 0,
    fee: 0,
    min_order: 0,
    radius: 0,
    average_time: 0
  },
  opening_hours: [],
  features: {
    is_pure_veg: false,
    has_delivery: false,
    has_takeaway: false,
    has_dining: false
  },
  status: ""
}

const getSafeImageUrl = (url: any): string => {
  if (!url || typeof url !== 'string' || url.trim() === "") {
    return "/food-placeholder.jpg"
  }
  if (Array.isArray(url)) {
    return url[0] || "/food-placeholder.jpg"
  }
  return url
}

export default function RestaurantPage() {
  const params = useParams<{ id: string }>()
  const [cart, setCart] = useState<CartItem[]>([])
  const [activeCategory, setActiveCategory] = useState("recommended")
  const [isFavorite, setIsFavorite] = useState(false)
  const [loading, setLoading] = useState(true)
  const [restaurant, setRestaurant] = useState<Restaurant>(initialRestaurantState)
  const [categories, setCategories] = useState<MenuCategory[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        const [restaurantRes, menuRes] = await Promise.all([
          fetch(`http://localhost:5000/api/restaurants/${params.id}`),
          fetch(`http://localhost:5000/api/restaurants/${params.id}/menu`)
        ])

        if (!restaurantRes.ok) throw new Error(`Failed to fetch restaurant: ${restaurantRes.status}`)
        if (!menuRes.ok) throw new Error(`Failed to fetch menu: ${menuRes.status}`)

        const [restaurantData, menuData] = await Promise.all([
          restaurantRes.json(),
          menuRes.json()
        ])

        if (restaurantData.success) {
          setRestaurant(restaurantData.data.restaurant)
          
          if (menuData.success) {
            const menuCategories: ApiMenuCategory[] = menuData.data.menu || menuData.data
            const processedCategories = menuCategories.map(category => ({
              id: category._id,
              name: category.name,
              description: category.description,
              image_url: category.image_url,
              items: category.items.map((item: any) => ({
                id: item._id,
                name: item.name,
                description: item.description,
                price: item.price,
                image: getSafeImageUrl(item.image_url || item.gallery_images),
                veg: item.is_veg || false,
                bestseller: item.is_bestseller || false,
                spicy: item.is_spicy || false,
                category: category.name
              }))
            }))

            setCategories(processedCategories)
          }
        } else {
          throw new Error(restaurantData.message || "Failed to load restaurant data")
        }
        
      } catch (err) {
        console.error('Fetch error:', err)
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
        setError(errorMessage)
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive"
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.id])

  const addToCart = (item: FoodItem) => {
    if (!restaurant) return
    
    setCart((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id)
      if (existingItem) {
        toast({
          title: "Item updated",
          description: `${item.name} quantity increased`,
        })
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        )
      }
      
      toast({
        title: "Item added",
        description: `${item.name} added to cart`,
      })
      
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          restaurant: restaurant.name,
          restaurantId: restaurant.id,
          image: item.image
        }
      ]
    })
  }

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === itemId)
      if (!existingItem) return prev

      if (existingItem.quantity > 1) {
        return prev.map((cartItem) =>
          cartItem.id === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem
        )
      }
      
      toast({
        title: "Item removed",
        description: `${existingItem.name} removed from cart`,
      })
      
      return prev.filter((cartItem) => cartItem.id !== itemId)
    })
  }

  const getCartTotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const getCartItemCount = () => cart.reduce((total, item) => total + item.quantity, 0)
  const getItemQuantity = (itemId: string) => cart.find((item) => item.id === itemId)?.quantity || 0

  const getFilteredItems = () => {
    if (activeCategory === "recommended") {
      return categories.flatMap(category => 
        category.items.filter(item => item.bestseller)
      )
    } else {
      const selectedCategory = categories.find(cat => cat.id === activeCategory)
      return selectedCategory ? selectedCategory.items : []
    }
  }

  const filteredItems = getFilteredItems()
  const deliveryTime = `${restaurant.delivery_info.time_min}-${restaurant.delivery_info.time_max} mins`
  const isOpen = restaurant.status === "active"

  const formatAddress = () => {
    const { address_line_1, address_line_2, city, state, postal_code } = restaurant.address
    return `${address_line_1}, ${address_line_2}, ${city}, ${state} - ${postal_code}`
  }

  const formatOpeningHours = () => {
    const today = new Date().toLocaleString('en-us', { weekday: 'long' }).toLowerCase()
    const todayHours = restaurant.opening_hours.find(hour => hour.day === today)
    
    if (!todayHours || todayHours.slots.length === 0) return "Closed today"
    
    return `Open today: ${todayHours.slots[0].open} - ${todayHours.slots[0].close}`
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header cart={[]} isAuthenticated={false} user={undefined} handleLogout={function (): void {
          throw new Error("Function not implemented.")
        } } searchQuery={""} setSearchQuery={function (query: string): void {
          throw new Error("Function not implemented.")
        } } searchHistory={[]} setSearchHistory={function (history: string[]): void {
          throw new Error("Function not implemented.")
        } } showSearchSuggestions={false} setShowSearchSuggestions={function (show: boolean): void {
          throw new Error("Function not implemented.")
        } } mobileMenuOpen={false} setMobileMenuOpen={function (open: boolean): void {
          throw new Error("Function not implemented.")
        } } />
        <div className="flex-1">
          <Skeleton className="w-full h-64 md:h-80" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1 space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="w-full h-12" />
                ))}
              </div>
              <div className="lg:col-span-3 space-y-4">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="w-full h-32" />
                ))}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header cart={[]} isAuthenticated={false} user={undefined} handleLogout={function (): void {
          throw new Error("Function not implemented.")
        } } searchQuery={""} setSearchQuery={function (query: string): void {
          throw new Error("Function not implemented.")
        } } searchHistory={[]} setSearchHistory={function (history: string[]): void {
          throw new Error("Function not implemented.")
        } } showSearchSuggestions={false} setShowSearchSuggestions={function (show: boolean): void {
          throw new Error("Function not implemented.")
        } } mobileMenuOpen={false} setMobileMenuOpen={function (open: boolean): void {
          throw new Error("Function not implemented.")
        } } />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md p-6">
            <h2 className="text-xl font-semibold text-red-500 mb-2">
              Error loading restaurant
            </h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <div className="space-x-2">
              <Button onClick={() => window.location.reload()}>Try Again</Button>
              <Link href="/">
                <Button variant="outline">Browse Restaurants</Button>
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header cart={cart} isAuthenticated={false} user={undefined} handleLogout={function (): void {
        throw new Error("Function not implemented.")
      } } searchQuery={""} setSearchQuery={function (query: string): void {
        throw new Error("Function not implemented.")
      } } searchHistory={[]} setSearchHistory={function (history: string[]): void {
        throw new Error("Function not implemented.")
      } } showSearchSuggestions={false} setShowSearchSuggestions={function (show: boolean): void {
        throw new Error("Function not implemented.")
      } } mobileMenuOpen={false} setMobileMenuOpen={function (open: boolean): void {
        throw new Error("Function not implemented.")
      } } />
      
      <div className="flex-1">
        {/* Restaurant Hero */}
        <div className="relative">
          <div className="w-full h-64 md:h-80 bg-gray-200 relative overflow-hidden">
            {restaurant.banner_url ? (
              <Image
                src={getSafeImageUrl(restaurant.banner_url)}
                alt={restaurant.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">{restaurant.name}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setIsFavorite(!isFavorite)}
              className="bg-white/90 hover:bg-white"
            >
              <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-700"}`} />
            </Button>
            <Button variant="outline" size="icon" className="bg-white/90 hover:bg-white">
              <Share className="h-5 w-5 text-gray-700" />
            </Button>
          </div>
          {restaurant.features.is_pure_veg && (
            <Badge className="absolute bottom-4 left-4 bg-green-500 text-white px-3 py-1">
              Pure Veg
            </Badge>
          )}
        </div>

        {/* Restaurant Info */}
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <div className="flex items-start space-x-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md bg-white">
                    {restaurant.logo_url ? (
                      <Image
                        src={getSafeImageUrl(restaurant.logo_url)}
                        alt={restaurant.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-orange-100 flex items-center justify-center">
                        <span className="text-orange-500 font-bold text-lg">
                          {restaurant.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
                    <p className="text-gray-600 mb-3">
                      {restaurant.cuisine_types.length > 0 ? restaurant.cuisine_types.join(", ") : "No cuisine specified"}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-sm mt-3">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-green-500 text-green-500" />
                    <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
                    <span className="text-gray-500">({restaurant.total_reviews} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{deliveryTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-gray-500">{restaurant.price_range.for_two}</span>
                  </div>
                  <Badge variant={isOpen ? "default" : "destructive"}>
                    {isOpen ? "Open Now" : "Closed"}
                  </Badge>
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="flex items-center space-x-2">
                      <Info className="h-4 w-4" />
                      <span>More Info</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
                    <SheetHeader className="sticky top-0 bg-background z-10 pb-4">
                      <SheetTitle className="text-2xl">{restaurant.name}</SheetTitle>
                      <SheetDescription className="text-base">
                        {restaurant.description || "No description available"}
                      </SheetDescription>
                    </SheetHeader>
                    
                    <div className="mt-6 space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold flex items-center">
                          <MapPin className="h-5 w-5 mr-2" />
                          Address
                        </h3>
                        <div className="pl-7">
                          <p className="text-gray-700">{formatAddress()}</p>
                          <Button variant="link" size="sm" className="pl-0 mt-1 text-orange-500">
                            View on Map
                          </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold flex items-center">
                          <Clock className="h-5 w-5 mr-2" />
                          Opening Hours
                        </h3>
                        <div className="pl-7">
                          <p className="text-gray-700">{formatOpeningHours()}</p>
                          <div className="mt-3">
                            <h4 className="font-medium mb-2">Weekly Schedule</h4>
                            <div className="space-y-2">
                              {restaurant.opening_hours.map((day) => (
                                <div key={day.day} className="flex justify-between">
                                  <span className="capitalize font-medium">{day.day}</span>
                                  <span>
                                    {day.slots.length > 0 
                                      ? day.slots.map(slot => `${slot.open} - ${slot.close}`).join(", ")
                                      : "Closed"}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="pl-2 space-y-2">
                          <div className="flex items-center">
                            <span className="w-24 font-medium">Phone:</span>
                            <a href={`tel:${restaurant.phone}`} className="text-orange-500 hover:underline">
                              {restaurant.phone}
                            </a>
                          </div>
                          <div className="flex items-center">
                            <span className="w-24 font-medium">Email:</span>
                            <a href={`mailto:${restaurant.email}`} className="text-orange-500 hover:underline">
                              {restaurant.email}
                            </a>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Delivery Information</h3>
                        <div className="pl-2 grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-500">Delivery Fee</p>
                            <p className="font-medium">₹{restaurant.delivery_info.fee}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Minimum Order</p>
                            <p className="font-medium">₹{restaurant.delivery_info.min_order}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Delivery Time</p>
                            <p className="font-medium">{deliveryTime}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Service Area</p>
                            <p className="font-medium">{restaurant.delivery_info.radius} km</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Features</h3>
                        <div className="pl-2 flex flex-wrap gap-2">
                          {restaurant.features.has_delivery && (
                            <Badge variant="secondary" className="flex items-center">
                              <Truck className="h-4 w-4 mr-1" /> Delivery
                            </Badge>
                          )}
                          {restaurant.features.has_takeaway && (
                            <Badge variant="secondary" className="flex items-center">
                              <Package className="h-4 w-4 mr-1" /> Takeaway
                            </Badge>
                          )}
                          {restaurant.features.has_dining && (
                            <Badge variant="secondary" className="flex items-center">
                              <Utensils className="h-4 w-4 mr-1" /> Dine-in
                            </Badge>
                          )}
                          {restaurant.features.is_pure_veg && (
                            <Badge className="bg-green-500 text-white flex items-center">
                              <Leaf className="h-4 w-4 mr-1" /> Pure Veg
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Menu Categories */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h2 className="text-lg font-semibold mb-4">Menu Categories</h2>
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveCategory("recommended")}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeCategory === "recommended"
                        ? "bg-orange-100 text-orange-700 border border-orange-200"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Recommended</span>
                      <span className="text-sm text-gray-500">
                        ({categories.flatMap(c => c.items.filter(i => i.bestseller)).length})
                      </span>
                    </div>
                  </button>
                  
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                        activeCategory === category.id
                          ? "bg-orange-100 text-orange-700 border border-orange-200"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{category.name}</span>
                        <span className="text-sm text-gray-500">({category.items.length})</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold capitalize">
                  {activeCategory === "recommended"
                    ? "Recommended"
                    : categories.find((c) => c.id === activeCategory)?.name || "Menu"}
                </h2>
                <span className="text-sm text-gray-500">{filteredItems.length} items</span>
              </div>

              {filteredItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">No items found in this category</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <CardContent className="p-0">
                        <div className="flex">
                          <div className="flex-1 p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <div
                                    className={`w-3 h-3 rounded border-2 ${
                                      item.veg ? "border-green-500" : "border-red-500"
                                    }`}
                                  >
                                    <div
                                      className={`w-full h-full rounded ${item.veg ? "bg-green-500" : "bg-red-500"}`}
                                    ></div>
                                  </div>
                                  {item.bestseller && (
                                    <Badge variant="secondary" className="text-xs">
                                      Bestseller
                                    </Badge>
                                  )}
                                  {item.spicy && (
                                    <Badge variant="destructive" className="text-xs">
                                      Spicy
                                    </Badge>
                                  )}
                                </div>
                                <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                                <div className="flex items-center space-x-3">
                                  <span className="font-bold text-lg">₹{item.price}</span>
                                  {item.rating && (
                                    <div className="flex items-center space-x-1">
                                      <Star className="h-3 w-3 fill-green-500 text-green-500" />
                                      <span className="text-sm font-medium">{item.rating.toFixed(1)}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="mt-3">
                              {getItemQuantity(item.id) === 0 ? (
                                <Button 
                                  onClick={() => addToCart(item)} 
                                  className="bg-orange-500 hover:bg-orange-600"
                                  size="sm"
                                  disabled={!isOpen}
                                >
                                  {isOpen ? "Add to Cart" : "Not Available"}
                                </Button>
                              ) : (
                                <div className="flex items-center space-x-3">
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => removeFromCart(item.id)}
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>
                                  <span className="font-medium">{getItemQuantity(item.id)}</span>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => addToCart(item)}
                                    disabled={!isOpen}
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="w-32 h-32 m-4 relative flex-shrink-0">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover rounded-lg"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = "/food-placeholder.jpg"
                              }}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Cart */}
      {cart.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-50">
          <Sheet>
            <SheetTrigger asChild>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 h-14 text-lg font-semibold shadow-lg">
                <div className="flex items-center justify-between w-full">
                  <span>{getCartItemCount()} items</span>
                  <span>View Cart • ₹{getCartTotal()}</span>
                </div>
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh]">
              <SheetHeader className="sticky top-0 bg-background z-10 pb-4">
                <SheetTitle>Your Cart</SheetTitle>
                <SheetDescription>
                  {getCartItemCount()} items from {restaurant.name}
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className="relative w-16 h-16">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="rounded object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/food-placeholder.jpg"
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-500">{item.restaurant}</p>
                      <p className="font-medium">₹{item.price}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const foodItem = categories
                            .flatMap(c => c.items)
                            .find(f => f.id === item.id)
                          if (foodItem) addToCart(foodItem)
                        }}
                        disabled={!isOpen}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 mt-6 sticky bottom-0 bg-background">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>₹{restaurant.delivery_info.fee}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>₹{getCartTotal() + restaurant.delivery_info.fee}</span>
                  </div>
                </div>
                <Link href="/checkout">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600">
                    Proceed to Checkout
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}
      
      <Footer />
    </div>
  )
}