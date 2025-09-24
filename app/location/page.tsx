"use client"

import { useState, useEffect } from "react"
import { MapPin, Search, Navigation, Clock, Star, Loader2, CheckCircle, Target, Map } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface ServiceArea {
  id: string
  name: string
  state: string
  image?: string
  coordinates: {
    lat: number
    lng: number
  }
  deliveryRadius: number // in km
  deliveryTime: string
  restaurantCount: number
}

interface SavedAddress {
  id: string
  type: "home" | "work" | "other"
  address: string
  landmark?: string
  isDefault: boolean
  coordinates: {
    lat: number
    lng: number
  }
}

export default function LocationPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedArea, setSelectedArea] = useState<ServiceArea | null>(null)
  const [currentLocation, setCurrentLocation] = useState<{
    address: string
    coordinates: { lat: number; lng: number }
  } | null>(null)
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)
  const [locationPermission, setLocationPermission] = useState<"granted" | "denied" | "prompt">("prompt")
  const [nearestServiceAreas, setNearestServiceAreas] = useState<ServiceArea[]>([])
  const [showServiceAreasDialog, setShowServiceAreasDialog] = useState(false)
  const [exactLocation, setExactLocation] = useState<{
    address: string
    coordinates: { lat: number; lng: number }
  } | null>(null)
  const [userCity, setUserCity] = useState<string | null>(null)

  // All service areas across India
  const serviceAreas: ServiceArea[] = [
    {
      id: "mumbai",
      name: "Mumbai",
      state: "Maharashtra",
      image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=300&h=200&fit=crop",
      coordinates: { lat: 19.0760, lng: 72.8777 },
      deliveryRadius: 25,
      deliveryTime: "25-35 mins",
      restaurantCount: 12500
    },
    {
      id: "delhi",
      name: "Delhi",
      state: "Delhi",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&h=200&fit=crop",
      coordinates: { lat: 28.7041, lng: 77.1025 },
      deliveryRadius: 30,
      deliveryTime: "30-40 mins",
      restaurantCount: 11000
    },
    {
      id: "bangalore",
      name: "Bangalore",
      state: "Karnataka",
      image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=300&h=200&fit=crop",
      coordinates: { lat: 12.9716, lng: 77.5946 },
      deliveryRadius: 20,
      deliveryTime: "25-35 mins",
      restaurantCount: 8500
    },
    {
      id: "hyderabad",
      name: "Hyderabad",
      state: "Telangana",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      coordinates: { lat: 17.3850, lng: 78.4867 },
      deliveryRadius: 25,
      deliveryTime: "30-40 mins",
      restaurantCount: 6500
    },
    {
      id: "lucknow",
      name: "Lucknow",
      state: "Uttar Pradesh",
      image: "https://images.unsplash.com/photo-1582564286939-400a311013a2?w=300&h=200&fit=crop",
      coordinates: { lat: 26.8467, lng: 80.9462 },
      deliveryRadius: 20,
      deliveryTime: "35-45 mins",
      restaurantCount: 3200
    },
    // Add more cities as needed
  ]

  const savedAddresses: SavedAddress[] = [
    {
      id: "1",
      type: "home",
      address: "123 Main Street, Gomti Nagar, Lucknow",
      landmark: "Near Metro Station",
      isDefault: true,
      coordinates: {
        lat: 26.8396,
        lng: 81.0019
      }
    },
    {
      id: "2",
      type: "work",
      address: "456 Business Park, Hazratganj, Lucknow",
      landmark: "Tower B, 5th Floor",
      isDefault: false,
      coordinates: {
        lat: 26.8467,
        lng: 80.9462
      }
    },
  ]

  // Calculate distance between two coordinates in km
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371 // Earth radius in km
    const dLat = deg2rad(lat2 - lat1)
    const dLon = deg2rad(lon2 - lon1)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  const deg2rad = (deg: number) => deg * (Math.PI / 180)

  // Find nearest service areas to current location
  const findNearestServiceAreas = (lat: number, lng: number) => {
    const areasWithDistance = serviceAreas.map(area => ({
      ...area,
      distance: calculateDistance(lat, lng, area.coordinates.lat, area.coordinates.lng),
      isInDeliveryRange: calculateDistance(lat, lng, area.coordinates.lat, area.coordinates.lng) <= area.deliveryRadius
    }))

    const nearest = areasWithDistance
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3)

    setNearestServiceAreas(nearest)
    return nearest
  }

  // Enhanced reverse geocoding with city detection
  const reverseGeocode = async (lat: number, lng: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      )
      
      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error)
      }
      
      const address = data.address
      let displayAddress = ""
      
      // Construct a readable address
      if (address.road) displayAddress += `${address.road}, `
      if (address.suburb) displayAddress += `${address.suburb}, `
      if (address.neighbourhood) displayAddress += `${address.neighbourhood}, `
      if (address.city || address.town || address.village) {
        displayAddress += `${address.city || address.town || address.village}, `
        setUserCity(address.city || address.town || address.village)
      }
      if (address.state) displayAddress += `${address.state}`
      if (address.postcode) displayAddress += ` ${address.postcode}`
      
      return displayAddress || "Your current location"
    } catch (error) {
      console.error("Geocoding error:", error)
      return `Near ${lat.toFixed(4)}, ${lng.toFixed(4)}`
    }
  }

  // Detect current location
  const detectCurrentLocation = async () => {
    setIsDetectingLocation(true)
    setNearestServiceAreas([])
    setCurrentLocation(null)
    setExactLocation(null)
    setUserCity(null)

    if (!navigator.geolocation) {
      toast({
        title: "Location not supported",
        description: "Your browser doesn't support location services",
        variant: "destructive",
      })
      setIsDetectingLocation(false)
      return
    }

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        })
      })

      const { latitude, longitude } = position.coords
      
      // Get exact address
      const exactAddress = await reverseGeocode(latitude, longitude)
      setExactLocation({
        address: exactAddress,
        coordinates: { lat: latitude, lng: longitude }
      })

      // Find nearest service areas
      const nearest = findNearestServiceAreas(latitude, longitude)
      
      if (nearest.length > 0) {
        // Check if we're within delivery range of any area
        const inRangeArea = nearest.find(area => area.isInDeliveryRange)
        if (inRangeArea) {
          setSelectedArea(inRangeArea)
          setCurrentLocation({
            address: exactAddress,
            coordinates: { lat: latitude, lng: longitude }
          })
        } else {
          // Show dialog with nearest service areas
          setShowServiceAreasDialog(true)
        }
      } else {
        // No service areas nearby
        setCurrentLocation({
          address: exactAddress,
          coordinates: { lat: latitude, lng: longitude }
        })
      }

      setLocationPermission("granted")

    } catch (error) {
      setLocationPermission("denied")
      toast({
        title: "Location access denied",
        description: "Please allow location access or select manually",
        variant: "destructive",
      })
    } finally {
      setIsDetectingLocation(false)
    }
  }

  // Filter cities based on search query
  const filteredServiceAreas = serviceAreas.filter(area => 
    area.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    area.state.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Check if location permission was previously granted
  useEffect(() => {
    if (navigator.permissions) {
      navigator.permissions.query({ name: "geolocation" }).then((result) => {
        setLocationPermission(result.state as "granted" | "denied" | "prompt")
      })
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Image src="/images/feasto-logo.png" alt="FEASTO" width={32} height={32} className="w-8 h-8" />
              <h1 className="text-xl font-semibold text-orange-500">Select Location</h1>
            </div>
            <div className="text-sm text-gray-500">Choose your delivery location</div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Current Location Detection */}
        <Card className="mb-8 overflow-hidden border-0 shadow-lg">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2 flex items-center space-x-2">
                  <Target className="h-6 w-6" />
                  <span>Use Current Location</span>
                </h2>
                <p className="opacity-90">We'll detect your exact location anywhere in India</p>
              </div>
              <Navigation className="h-12 w-12 opacity-80" />
            </div>
          </div>
          <CardContent className="p-6">
            {exactLocation ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-900">Your Exact Location</p>
                      <p className="text-sm text-blue-700">{exactLocation.address}</p>
                      <p className="text-xs text-blue-600">
                        Coordinates: {exactLocation.coordinates.lat.toFixed(6)}, {exactLocation.coordinates.lng.toFixed(6)}
                      </p>
                    </div>
                  </div>
                </div>

                {currentLocation ? (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Service Available</p>
                        <p className="text-sm text-green-700">
                          Delivery available from {selectedArea?.name} ({calculateDistance(
                            exactLocation.coordinates.lat,
                            exactLocation.coordinates.lng,
                            selectedArea!.coordinates.lat,
                            selectedArea!.coordinates.lng
                          ).toFixed(1)} km away)
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Map className="h-6 w-6 text-amber-600" />
                      <div>
                        <p className="font-medium text-amber-900">Service Not Available</p>
                        <p className="text-sm text-amber-700">
                          We don't currently deliver to your exact location
                        </p>
                        <Button 
                          variant="link" 
                          className="text-amber-600 p-0 h-auto"
                          onClick={() => setShowServiceAreasDialog(true)}
                        >
                          See nearest service areas
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Button
                onClick={detectCurrentLocation}
                disabled={isDetectingLocation}
                className="w-full bg-blue-500 hover:bg-blue-600 h-12 text-lg"
              >
                {isDetectingLocation ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Detecting Location...
                  </>
                ) : (
                  <>
                    <Navigation className="h-5 w-5 mr-2" />
                    Detect My Exact Location
                  </>
                )}
              </Button>
            )}

            {locationPermission === "denied" && (
              <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 text-sm">
                  <strong>Location access blocked.</strong> Please enable location services in your browser settings or
                  select your city manually below.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Saved Addresses */}
        {savedAddresses.length > 0 && (
          <Card className="mb-8 border-0 shadow-md">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-orange-500" />
                  <span>Saved Addresses</span>
                </CardTitle>
                <Button variant="outline" size="sm" className="border-orange-200 hover:border-orange-300">
                  Add New
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedAddresses.map((address) => (
                  <div
                    key={address.id}
                    onClick={() => {
                      // Set exact location
                      reverseGeocode(address.coordinates.lat, address.coordinates.lng)
                        .then(addressText => {
                          setExactLocation({
                            address: addressText,
                            coordinates: address.coordinates
                          })
                          
                          // Find nearest service areas
                          const nearest = findNearestServiceAreas(
                            address.coordinates.lat, 
                            address.coordinates.lng
                          )
                          
                          // Check if in delivery range
                          const inRangeArea = nearest.find(area => 
                            calculateDistance(
                              address.coordinates.lat,
                              address.coordinates.lng,
                              area.coordinates.lat,
                              area.coordinates.lng
                            ) <= area.deliveryRadius
                          )
                          
                          if (inRangeArea) {
                            setSelectedArea(inRangeArea)
                            setCurrentLocation({
                              address: addressText,
                              coordinates: address.coordinates
                            })
                          } else {
                            setShowServiceAreasDialog(true)
                          }
                        })
                    }}
                    className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-orange-50 cursor-pointer transition-colors hover:border-orange-300"
                  >
                    <div className="text-2xl">
                      {address.type === "home" ? "🏠" : address.type === "work" ? "🏢" : "📍"}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium capitalize">{address.type}</span>
                        {address.isDefault && <Badge className="bg-orange-500">Default</Badge>}
                      </div>
                      <p className="text-sm text-gray-600">{address.address}</p>
                      {address.landmark && <p className="text-xs text-gray-500">{address.landmark}</p>}
                    </div>
                    <MapPin className="h-5 w-5 text-orange-400" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search Cities */}
        <Card className="mb-8 border-0 shadow-md">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-orange-500" />
              <span>Search Cities</span>
            </CardTitle>
            <CardDescription>Find service areas to order delicious food</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search for your city..."
                className="pl-10 h-12 text-lg border-orange-200 focus:border-orange-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchQuery ? (
          <Card className="mb-8 border-0 shadow-md">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
              <CardTitle>Search Results</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {filteredServiceAreas.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredServiceAreas.map((area) => (
                    <div
                      key={area.id}
                      onClick={() => {
                        setSelectedArea(area)
                        setCurrentLocation({
                          address: `${area.name}, ${area.state}`,
                          coordinates: area.coordinates
                        })
                      }}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        selectedArea?.id === area.id ? "border-orange-500 bg-orange-50 shadow-md" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {area.image && (
                          <Image
                            src={area.image}
                            alt={area.name}
                            width={60}
                            height={60}
                            className="rounded object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold">{area.name}</h3>
                          <p className="text-sm text-gray-600">{area.state}</p>
                          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                            <span>{area.restaurantCount.toLocaleString()} restaurants</span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{area.deliveryTime}</span>
                            </span>
                          </div>
                        </div>
                        {selectedArea?.id === area.id && <CheckCircle className="h-5 w-5 text-green-500" />}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <MapPin className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No service areas found</h3>
                  <p className="text-gray-500">Try searching with a different keyword</p>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Popular Cities */}
            <Card className="mb-8 border-0 shadow-md">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-orange-500" />
                  <span>Popular Cities</span>
                </CardTitle>
                <CardDescription>Most ordered cities with fastest delivery</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {serviceAreas.filter(a => a.restaurantCount > 5000).map((area) => (
                    <div
                      key={area.id}
                      onClick={() => {
                        setSelectedArea(area)
                        setCurrentLocation({
                          address: `${area.name}, ${area.state}`,
                          coordinates: area.coordinates
                        })
                      }}
                      className={`relative overflow-hidden rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${
                        selectedArea?.id === area.id ? "ring-2 ring-orange-500 shadow-lg" : "hover:shadow-lg"
                      }`}
                    >
                      {area.image && (
                        <Image
                          src={area.image}
                          alt={area.name}
                          width={300}
                          height={200}
                          className="w-full h-40 object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
                        <div className="p-4 text-white w-full">
                          <h3 className="font-semibold text-lg">{area.name}</h3>
                          <p className="text-sm opacity-90">{area.state}</p>
                          <div className="flex items-center justify-between mt-2 text-xs">
                            <span>{area.restaurantCount.toLocaleString()} restaurants</span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{area.deliveryTime}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge className="absolute top-3 right-3 bg-orange-500">Popular</Badge>
                      {selectedArea?.id === area.id && (
                        <div className="absolute top-3 left-3">
                          <CheckCircle className="h-6 w-6 text-white bg-green-500 rounded-full" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Other Cities */}
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle>Other Service Areas</CardTitle>
                <CardDescription>More cities where we deliver</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceAreas.filter(a => a.restaurantCount <= 5000).map((area) => (
                    <div
                      key={area.id}
                      onClick={() => {
                        setSelectedArea(area)
                        setCurrentLocation({
                          address: `${area.name}, ${area.state}`,
                          coordinates: area.coordinates
                        })
                      }}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedArea?.id === area.id
                          ? "border-orange-500 bg-orange-50 shadow-md"
                          : "hover:bg-gray-50 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {area.image && (
                          <Image
                            src={area.image}
                            alt={area.name}
                            width={50}
                            height={50}
                            className="rounded object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold">{area.name}</h3>
                          <p className="text-sm text-gray-600">{area.state}</p>
                          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                            <span>{area.restaurantCount.toLocaleString()} restaurants</span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{area.deliveryTime}</span>
                            </span>
                          </div>
                        </div>
                        {selectedArea?.id === area.id && <CheckCircle className="h-5 w-5 text-green-500" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Confirm Location */}
        {selectedArea && (
          <div className="fixed bottom-4 left-4 right-4 z-50 max-w-6xl mx-auto">
            <Card className="shadow-2xl border-2 border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{selectedArea.name}</h3>
                      <p className="text-sm text-gray-600">{selectedArea.state}</p>
                      <p className="text-xs text-green-600 font-medium">
                        {selectedArea.restaurantCount.toLocaleString()} restaurants available
                      </p>
                      {exactLocation && (
                        <p className="text-xs text-gray-500">
                          ~{calculateDistance(
                            exactLocation.coordinates.lat,
                            exactLocation.coordinates.lng,
                            selectedArea.coordinates.lat,
                            selectedArea.coordinates.lng
                          ).toFixed(1)} km from your location
                        </p>
                      )}
                    </div>
                  </div>
                  <Button
                    size="lg"
                    className="bg-orange-500 hover:bg-orange-600 px-8 py-3 text-lg font-semibold"
                    onClick={() => (window.location.href = "/")}
                  >
                    Confirm Location
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Nearest Service Areas Dialog */}
        <Dialog open={showServiceAreasDialog} onOpenChange={setShowServiceAreasDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nearest Service Areas</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                {exactLocation ? (
                  <>We don't currently deliver to <strong>{exactLocation.address}</strong>, but here are the nearest areas we serve:</>
                ) : (
                  "Here are the nearest service areas:"
                )}
              </p>
              
              <div className="space-y-3">
                {nearestServiceAreas.map(area => (
                  <div 
                    key={area.id}
                    className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => {
                      setSelectedArea(area)
                      setCurrentLocation(exactLocation)
                      setShowServiceAreasDialog(false)
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{area.name}, {area.state}</p>
                        <p className="text-sm text-gray-600">
                          {calculateDistance(
                            exactLocation!.coordinates.lat,
                            exactLocation!.coordinates.lng,
                            area.coordinates.lat,
                            area.coordinates.lng
                          ).toFixed(1)} km away • {area.deliveryTime}
                        </p>
                        <p className="text-xs text-gray-500">
                          {area.restaurantCount.toLocaleString()} restaurants
                        </p>
                      </div>
                      <Button size="sm">Select</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}