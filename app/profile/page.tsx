"use client"

import { useState } from "react"
import {
  Heart,
  Clock,
  Settings,
  Edit,
  Phone,
  Mail,
  Camera,
  CreditCard,
  Gift,
  HelpCircle,
  LogOut,
  Star,
  Award,
  TrendingUp,
  Shield,
  Bell,
  Wallet,
  MapPin,
  Zap,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProfilePage() {
  const [user] = useState({
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 9876543210",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    joinDate: "January 2023",
    totalOrders: 47,
    favoriteRestaurants: 12,
    loyaltyPoints: 1250,
    membershipLevel: "Gold",
    nextLevelPoints: 250,
    totalSavings: 2450,
    reviewsCount: 23,
    averageRating: 4.8,
  })

  const recentOrders = [
    {
      id: "1",
      restaurant: "Domino's Pizza",
      items: "Margherita Pizza, Garlic Bread",
      amount: 599,
      date: "2 days ago",
      status: "Delivered",
      rating: 5,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=60&h=60&fit=crop",
    },
    {
      id: "2",
      restaurant: "McDonald's",
      items: "Big Mac, French Fries, Coke",
      amount: 349,
      date: "5 days ago",
      status: "Delivered",
      rating: 4,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=60&h=60&fit=crop",
    },
    {
      id: "3",
      restaurant: "KFC",
      items: "Zinger Burger, Hot Wings",
      amount: 429,
      date: "1 week ago",
      status: "Delivered",
      rating: 5,
      image: "https://images.unsplash.com/photo-1606755962773-d324e2d53352?w=60&h=60&fit=crop",
    },
  ]

  const addresses = [
    {
      id: "1",
      type: "Home",
      address: "123 Main Street, Andheri West, Mumbai - 400058",
      landmark: "Near Metro Station",
      isDefault: true,
    },
    {
      id: "2",
      type: "Work",
      address: "456 Business Park, Bandra Kurla Complex, Mumbai - 400051",
      landmark: "Tower B, 5th Floor",
      isDefault: false,
    },
  ]

  const achievements = [
    {
      icon: <Award className="h-6 w-6" />,
      title: "Foodie Explorer",
      description: "Ordered from 25+ restaurants",
      earned: true,
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Top Reviewer",
      description: "20+ helpful reviews",
      earned: true,
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Loyalty Champion",
      description: "Gold membership achieved",
      earned: true,
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Safety First",
      description: "Complete profile verification",
      earned: false,
    },
  ]

  const getAddressIcon = (type: string) => {
    switch (type) {
      case "home":
        return "🏠"
      case "work":
        return "🏢"
      default:
        return "📍"
    }
  }

  const getMembershipColor = (level: string) => {
    switch (level) {
      case "Gold":
        return "bg-yellow-500"
      case "Silver":
        return "bg-gray-400"
      case "Platinum":
        return "bg-purple-500"
      default:
        return "bg-orange-500"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Profile Header */}
        <Card className="mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 h-32"></div>
          <CardContent className="relative p-6 -mt-16">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback className="text-2xl bg-orange-100 text-orange-600">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute -bottom-2 -right-2 rounded-full w-10 h-10 p-0 bg-orange-500 hover:bg-orange-600"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-2">
                  <h2 className="text-3xl font-bold text-gray-900">{user.name}</h2>
                  <Badge className={`${getMembershipColor(user.membershipLevel)} text-white`}>
                    {user.membershipLevel} Member
                  </Badge>
                </div>
                <p className="text-gray-600 mb-3">Member since {user.joinDate}</p>
                <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4 text-orange-500" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4 text-orange-500" />
                    <span>{user.phone}</span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progress to Platinum</span>
                    <span className="text-sm text-gray-500">{user.nextLevelPoints} points to go</span>
                  </div>
                  <Progress value={83} className="h-2 bg-gray-200" indicatorClassName="bg-orange-500" />
                </div>
              </div>
              <Button
                variant="outline"
                className="flex items-center space-x-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50"
              >
                <Edit className="h-4 w-4 text-orange-500" />
                <span>Edit Profile</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center hover:shadow-lg transition-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mx-auto mb-4">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{user.totalOrders}</h3>
              <p className="text-gray-600">Total Orders</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{user.favoriteRestaurants}</h3>
              <p className="text-gray-600">Favorites</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-4">
                <Gift className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{user.loyaltyPoints}</h3>
              <p className="text-gray-600">Loyalty Points</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4">
                <Wallet className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">₹{user.totalSavings}</h3>
              <p className="text-gray-600">Total Savings</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabbed Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-orange-50 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Orders
            </TabsTrigger>
            <TabsTrigger value="addresses" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
              Addresses
            </TabsTrigger>
            <TabsTrigger
              value="achievements"
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
            >
              Achievements
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card className="border-0 shadow-md">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-orange-500" />
                      <span>Recent Orders</span>
                    </CardTitle>
                    <Link href="/orders">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-orange-200 hover:border-orange-300 hover:bg-orange-50"
                      >
                        View All
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center space-x-4 p-3 border rounded-lg hover:bg-orange-50 transition-colors hover:border-orange-200"
                      >
                        <Image
                          src={order.image || "/placeholder.svg"}
                          alt={order.restaurant}
                          width={50}
                          height={50}
                          className="rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{order.restaurant}</h4>
                          <p className="text-sm text-gray-600">{order.items}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="font-medium text-orange-600">₹{order.amount}</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(order.rating)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">
                          {order.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="border-0 shadow-md">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-orange-500" />
                    <span>Quick Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/orders">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center space-y-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50"
                      >
                        <Clock className="h-6 w-6 text-orange-500" />
                        <span>Order History</span>
                      </Button>
                    </Link>
                    <Link href="/favorites">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center space-y-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50"
                      >
                        <Heart className="h-6 w-6 text-red-500" />
                        <span>Favorites</span>
                      </Button>
                    </Link>
                    <Link href="/payment-methods">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center space-y-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50"
                      >
                        <CreditCard className="h-6 w-6 text-blue-500" />
                        <span>Payments</span>
                      </Button>
                    </Link>
                    <Link href="/help">
                      <Button
                        variant="outline"
                        className="w-full h-20 flex flex-col items-center space-y-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50"
                      >
                        <HelpCircle className="h-6 w-6 text-purple-500" />
                        <span>Help</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <span>Order History</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-orange-50 transition-colors hover:border-orange-200"
                    >
                      <div className="flex items-center space-x-4">
                        <Image
                          src={order.image || "/placeholder.svg"}
                          alt={order.restaurant}
                          width={60}
                          height={60}
                          className="rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-medium">{order.restaurant}</h4>
                          <p className="text-sm text-gray-600">{order.items}</p>
                          <p className="text-sm text-gray-500">{order.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-orange-600">₹{order.amount}</p>
                        <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50 mt-1">
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Button className="bg-orange-500 hover:bg-orange-600">View All Orders</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="addresses">
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-orange-500" />
                    <span>Saved Addresses</span>
                  </CardTitle>
                  <Button className="bg-orange-500 hover:bg-orange-600">Add New Address</Button>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className="p-4 border rounded-lg hover:bg-orange-50 transition-colors hover:border-orange-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{getAddressIcon(address.type.toLowerCase())}</span>
                          <span className="font-medium">{address.type}</span>
                          {address.isDefault && <Badge className="bg-green-500">Default</Badge>}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-orange-500 hover:text-orange-600 hover:bg-orange-50"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-gray-600">{address.address}</p>
                      {address.landmark && <p className="text-xs text-gray-500 mt-1">{address.landmark}</p>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-orange-500" />
                  <span>Achievements & Badges</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg ${
                        achievement.earned ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-full ${
                            achievement.earned ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="font-medium">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Account Settings */}
        <Card className="mt-8 border-0 shadow-md">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
            <CardTitle className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-orange-500" />
              <span>Account Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              <Link href="/settings">
                <div className="flex items-center justify-between p-3 hover:bg-orange-50 rounded-lg cursor-pointer transition-colors">
                  <div className="flex items-center space-x-3">
                    <Settings className="h-5 w-5 text-orange-500" />
                    <span>Account Settings</span>
                  </div>
                  <span className="text-gray-400">›</span>
                </div>
              </Link>
              <Separator />
              <Link href="/notifications">
                <div className="flex items-center justify-between p-3 hover:bg-orange-50 rounded-lg cursor-pointer transition-colors">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-5 w-5 text-orange-500" />
                    <span>Notification Settings</span>
                  </div>
                  <span className="text-gray-400">›</span>
                </div>
              </Link>
              <Separator />
              <Link href="/privacy">
                <div className="flex items-center justify-between p-3 hover:bg-orange-50 rounded-lg cursor-pointer transition-colors">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-orange-500" />
                    <span>Privacy & Security</span>
                  </div>
                  <span className="text-gray-400">›</span>
                </div>
              </Link>
              <Separator />
              <div className="flex items-center justify-between p-3 hover:bg-red-50 rounded-lg cursor-pointer transition-colors text-red-600">
                <div className="flex items-center space-x-3">
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </div>
                <span className="text-red-400">›</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
