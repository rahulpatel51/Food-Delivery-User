"use client"

import { useState } from "react"
import { Clock, CheckCircle, XCircle, Package, Truck, Star, RotateCcw, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

interface Order {
  id: string
  restaurant: string
  restaurantImage: string
  items: string[]
  amount: number
  date: string
  status: "preparing" | "on-the-way" | "delivered" | "cancelled"
  deliveryTime: string
  orderNumber: string
  paymentMethod: string
  deliveryAddress: string
  estimatedTime?: string
  deliveryPartner?: {
    name: string
    phone: string
    image: string
  }
}

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("ongoing")

  const orders: Order[] = [
    {
      id: "1",
      restaurant: "Domino's Pizza",
      restaurantImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=80&h=80&fit=crop",
      items: ["Margherita Pizza (Large)", "Garlic Bread", "Coke (500ml)"],
      amount: 599,
      date: "Today, 2:30 PM",
      status: "on-the-way",
      deliveryTime: "15-20 mins",
      orderNumber: "ORD123456",
      paymentMethod: "Online Payment",
      deliveryAddress: "123 Main Street, Andheri West, Mumbai",
      estimatedTime: "3:00 PM",
      deliveryPartner: {
        name: "Rajesh Kumar",
        phone: "+91 9876543210",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      },
    },
    {
      id: "2",
      restaurant: "McDonald's",
      restaurantImage: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=80&h=80&fit=crop",
      items: ["Big Mac", "French Fries (Large)", "McFlurry Oreo"],
      amount: 449,
      date: "Today, 1:15 PM",
      status: "preparing",
      deliveryTime: "25-30 mins",
      orderNumber: "ORD123455",
      paymentMethod: "Cash on Delivery",
      deliveryAddress: "123 Main Street, Andheri West, Mumbai",
      estimatedTime: "1:45 PM",
    },
    {
      id: "3",
      restaurant: "KFC",
      restaurantImage: "https://images.unsplash.com/photo-1606755962773-d324e2d53352?w=80&h=80&fit=crop",
      items: ["Zinger Burger", "Hot Wings (6 pcs)", "Pepsi (500ml)"],
      amount: 429,
      date: "Yesterday, 8:30 PM",
      status: "delivered",
      deliveryTime: "Delivered",
      orderNumber: "ORD123454",
      paymentMethod: "Online Payment",
      deliveryAddress: "123 Main Street, Andheri West, Mumbai",
    },
    {
      id: "4",
      restaurant: "Subway",
      restaurantImage: "https://images.unsplash.com/photo-1555072956-7758afb20e8f?w=80&h=80&fit=crop",
      items: ["Veggie Delite (6 inch)", "Cookies (2 pcs)", "Orange Juice"],
      amount: 299,
      date: "2 days ago, 7:45 PM",
      status: "delivered",
      deliveryTime: "Delivered",
      orderNumber: "ORD123453",
      paymentMethod: "Online Payment",
      deliveryAddress: "456 Business Park, Bandra Kurla Complex, Mumbai",
    },
  ]

  const ongoingOrders = orders.filter((order) => order.status === "preparing" || order.status === "on-the-way")
  const pastOrders = orders.filter((order) => order.status === "delivered" || order.status === "cancelled")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "preparing":
        return <Clock className="h-4 w-4" />
      case "on-the-way":
        return <Truck className="h-4 w-4" />
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "preparing":
        return "bg-yellow-100 text-yellow-800"
      case "on-the-way":
        return "bg-blue-100 text-blue-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getProgressValue = (status: string) => {
    switch (status) {
      case "preparing":
        return 33
      case "on-the-way":
        return 66
      case "delivered":
        return 100
      default:
        return 0
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-green-500 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <Image 
              src="/images/feasto-logo.png" 
              alt="FEASTO" 
              width={60} 
              height={60} 
              className="w-15 h-15"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Your Order History</h1>
          <p className="text-lg mb-6">Track, reorder, or rate your past orders</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Package className="h-4 w-4 mr-1" />
              {ongoingOrders.length} Active Orders
            </Badge>
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Clock className="h-4 w-4 mr-1" />
              {pastOrders.length} Past Orders
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
            <TabsTrigger value="ongoing" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Ongoing ({ongoingOrders.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Past ({pastOrders.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ongoing" className="mt-6">
            {ongoingOrders.length === 0 ? (
              <Card className="border-0 shadow-sm">
                <CardContent className="text-center py-12">
                  <Package className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No active orders</h3>
                  <p className="text-gray-500 mb-6">You don't have any ongoing orders at the moment</p>
                  <Link href="/">
                    <Button className="bg-orange-500 hover:bg-orange-600">Explore Restaurants</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {ongoingOrders.map((order) => (
                  <Card key={order.id} className="overflow-hidden border-0 shadow-sm">
                    <CardHeader className="pb-3 bg-gradient-to-r from-orange-50 to-orange-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Image
                            src={order.restaurantImage || "/placeholder.svg"}
                            alt={order.restaurant}
                            width={50}
                            height={50}
                            className="rounded object-cover"
                          />
                          <div>
                            <CardTitle className="text-lg">{order.restaurant}</CardTitle>
                            <CardDescription>Order #{order.orderNumber}</CardDescription>
                          </div>
                        </div>
                        <Badge className={`${getStatusColor(order.status)} flex items-center space-x-1`}>
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status.replace("-", " ")}</span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      {/* Order Progress */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Order Status</span>
                          <span className="text-sm text-gray-500">{order.estimatedTime}</span>
                        </div>
                        <Progress value={getProgressValue(order.status)} className="h-2" />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>Order Placed</span>
                          <span>Preparing</span>
                          <span>On the way</span>
                          <span>Delivered</span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Items Ordered:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {order.items.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Delivery Partner (if on the way) */}
                      {order.status === "on-the-way" && order.deliveryPartner && (
                        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                          <h4 className="font-medium mb-2 text-blue-900">Delivery Partner</h4>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Image
                                src={order.deliveryPartner.image || "/placeholder.svg"}
                                alt={order.deliveryPartner.name}
                                width={40}
                                height={40}
                                className="rounded-full object-cover"
                              />
                              <div>
                                <p className="font-medium text-blue-900">{order.deliveryPartner.name}</p>
                                <p className="text-sm text-blue-700">On the way to you</p>
                              </div>
                            </div>
                            <Link href={`tel:${order.deliveryPartner.phone}`}>
                              <Button size="sm" variant="outline">
                                <Phone className="h-4 w-4 mr-1" />
                                Call
                              </Button>
                            </Link>
                          </div>
                        </div>
                      )}

                      {/* Order Details */}
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <p className="text-gray-600">Total Amount</p>
                          <p className="font-semibold text-lg">₹{order.amount}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-600">Ordered on</p>
                          <p className="font-medium">{order.date}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3 mt-4">
                        <Button variant="outline" className="flex-1">
                          Track Order
                        </Button>
                        {order.status === "preparing" && (
                          <Button variant="outline" className="flex-1">
                            Cancel Order
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past" className="mt-6">
            {pastOrders.length === 0 ? (
              <Card className="border-0 shadow-sm">
                <CardContent className="text-center py-12">
                  <Clock className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No past orders</h3>
                  <p className="text-gray-500 mb-6">You haven't placed any orders yet</p>
                  <Link href="/">
                    <Button className="bg-orange-500 hover:bg-orange-600">Explore Restaurants</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {pastOrders.map((order) => (
                  <Card key={order.id} className="overflow-hidden border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <Image
                          src={order.restaurantImage || "/placeholder.svg"}
                          alt={order.restaurant}
                          width={60}
                          height={60}
                          className="rounded object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold">{order.restaurant}</h3>
                            <Badge className={`${getStatusColor(order.status)} flex items-center space-x-1`}>
                              {getStatusIcon(order.status)}
                              <span className="capitalize">{order.status}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">
                            {order.items.slice(0, 2).join(", ")}
                            {order.items.length > 2 && ` +${order.items.length - 2} more`}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold">₹{order.amount}</span>
                            <span className="text-sm text-gray-500">{order.date}</span>
                          </div>
                        </div>
                      </div>

                      {order.status === "delivered" && (
                        <div className="flex space-x-3 mt-4 pt-4 border-t">
                          <Button variant="outline" size="sm" className="flex-1">
                            <RotateCcw className="h-4 w-4 mr-1" />
                            Reorder
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Star className="h-4 w-4 mr-1" />
                            Rate Order
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            View Details
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}