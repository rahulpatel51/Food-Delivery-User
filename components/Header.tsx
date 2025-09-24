"use client"

import { useState } from "react"
import {
  Search,
  MapPin,
  Percent,
  Phone,
  Mail,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronRight,
  LogOut,
  Clock,
  Plus,
  Minus,
  XCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "sonner"

interface HeaderProps {
  cart: CartItem[]
  isAuthenticated: boolean
  user: any
  handleLogout: () => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  searchHistory: string[]
  setSearchHistory: (history: string[]) => void
  showSearchSuggestions: boolean
  setShowSearchSuggestions: (show: boolean) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  restaurant: string
  image: string
}

const DEFAULT_SEARCH_SUGGESTIONS = [
  "Pizza near me",
  "Best burgers",
  "Chinese restaurants",
  "Healthy food options",
  "Desserts and sweets",
  "Fast food delivery",
  "Vegetarian meals",
  "Late night delivery",
]

export default function Header({
  cart,
  isAuthenticated,
  user,
  handleLogout,
  searchQuery,
  setSearchQuery,
  searchHistory,
  setSearchHistory,
  showSearchSuggestions,
  setShowSearchSuggestions,
  mobileMenuOpen,
  setMobileMenuOpen,
}: HeaderProps) {
  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query && !searchHistory.includes(query)) {
      setSearchHistory([query, ...searchHistory.slice(0, 4)])
    }
    setShowSearchSuggestions(false)
  }

  const handleDeleteHistoryItem = (itemToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updatedHistory = searchHistory.filter(item => item !== itemToDelete)
    setSearchHistory(updatedHistory)
  }

  const filteredSuggestions = DEFAULT_SEARCH_SUGGESTIONS.filter((suggestion) =>
    suggestion.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      {/* Top Bar */}
      <div className="bg-orange-500 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>1800-123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@feasto.com</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/partner" className="hover:text-orange-200">
                Partner with us
              </Link>
              <Link href="/careers" className="hover:text-orange-200">
                Careers
              </Link>
              <Link href="/help" className="hover:text-orange-200">
                Help
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image 
                src="/images/feasto-logo.png" 
                alt="Feasto" 
                width={40} 
                height={40} 
                className="w-10 h-10"
                priority
              />
              <span className="text-2xl font-bold text-orange-500">FEASTO</span>
            </Link>
          </div>

          {/* Location */}
          <Link
            href="/location"
            className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <MapPin className="h-5 w-5 text-orange-500" />
            <div className="text-left">
              <div className="text-sm text-gray-500">Deliver to</div>
              <div className="font-medium text-gray-900">Mumbai, Maharashtra</div>
            </div>
            <ChevronRight className="h-4 w-4" />
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search for restaurants, cuisines, or dishes"
                className="pl-10 pr-4 py-3 w-full border-2 border-gray-200 focus:border-orange-500 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSearchSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
              />

              {/* Search Suggestions Dropdown */}
              {showSearchSuggestions && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50">
                  {searchHistory.length > 0 && (
                    <div className="p-3 border-b">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Searches</h4>
                      <div className="space-y-1">
                        {searchHistory.map((item, index) => (
                          <button
                            key={index}
                            onClick={() => handleSearch(item)}
                            className="flex items-center justify-between w-full text-left p-2 hover:bg-gray-50 rounded text-sm group"
                          >
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span>{item}</span>
                            </div>
                            <button
                              onClick={(e) => handleDeleteHistoryItem(item, e)}
                              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-opacity"
                              title="Remove from history"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="p-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Popular Searches</h4>
                    <div className="space-y-1">
                      {filteredSuggestions.slice(0, 5).map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSearch(suggestion)}
                          className="flex items-center space-x-2 w-full text-left p-2 hover:bg-gray-50 rounded text-sm"
                        >
                          <Search className="h-4 w-4 text-gray-400" />
                          <span>{suggestion}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Offers */}
            <Link href="/offers">
              <Button
                variant="ghost"
                className="hidden md:flex items-center space-x-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50"
              >
                <Percent className="h-4 w-4" />
                <span>Offers</span>
              </Button>
            </Link>

            {/* Cart */}
            <CartSheet cart={cart} getCartTotal={getCartTotal} getCartItemCount={getCartItemCount} />

            {/* User Profile */}
            {isAuthenticated ? (
              <UserDropdown 
                user={user} 
                handleLogout={handleLogout} 
              />
            ) : (
              <AuthButtons />
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="outline"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search for restaurants and food"
              className="pl-10 pr-4 py-3 w-full border-2 border-gray-200 focus:border-orange-500 rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearchSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
            />
          </div>
        </div>
      </div>
    </header>
  )
}

// Extracted components for better organization

function CartSheet({ cart, getCartTotal, getCartItemCount }: { 
  cart: CartItem[], 
  getCartTotal: () => number, 
  getCartItemCount: () => number 
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative border-2 border-orange-200 hover:border-orange-300">
          <ShoppingCart className="h-5 w-5" />
          {getCartItemCount() > 0 && (
            <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500">
              {getCartItemCount()}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
          <SheetDescription>
            {cart.length === 0 ? "Your cart is empty" : `${getCartItemCount()} items in cart`}
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {cart.length === 0 ? (
            <EmptyCart />
          ) : (
            <>
              <div className="max-h-96 overflow-y-auto space-y-3">
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              <CartSummary total={getCartTotal()} />
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

function CartItem({ item }: { item: CartItem }) {
  return (
    <div className="flex items-center space-x-3 p-3 border rounded-lg">
      <Image
        src={item.image || "/placeholder.svg"}
        alt={item.name}
        width={50}
        height={50}
        className="rounded object-cover"
      />
      <div className="flex-1">
        <h4 className="font-medium">{item.name}</h4>
        <p className="text-sm text-gray-500">{item.restaurant}</p>
        <p className="font-medium text-orange-600">₹{item.price}</p>
      </div>
      <div className="flex items-center space-x-2">
        <Button size="sm" variant="outline">
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <Button size="sm" variant="outline">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

function CartSummary({ total }: { total: number }) {
  return (
    <div className="border-t pt-4">
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery Fee</span>
          <span>₹29</span>
        </div>
        <div className="flex justify-between font-semibold text-lg border-t pt-2">
          <span>Total</span>
          <span className="text-orange-600">₹{total + 29}</span>
        </div>
      </div>
      <Link href="/checkout">
        <Button className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-lg">
          Proceed to Checkout
        </Button>
      </Link>
    </div>
  )
}

function EmptyCart() {
  return (
    <div className="text-center py-12">
      <ShoppingCart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
      <p className="text-gray-500 text-lg">Your cart is empty</p>
      <p className="text-sm text-gray-400 mb-6">Add some delicious food to get started</p>
      <Link href="/">
        <Button className="bg-orange-500 hover:bg-orange-600">Start Ordering</Button>
      </Link>
    </div>
  )
}

function UserDropdown({ user, handleLogout }: { user: any, handleLogout: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center space-x-2 border-2 border-orange-200 hover:border-orange-300"
        >
          <Avatar className="w-8 h-8">
            <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
            <AvatarFallback className="bg-orange-100 text-orange-600">
              {user?.name
                ?.split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="hidden md:block">{user?.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem asChild>
          <Link href="/profile" className="flex items-center space-x-2 cursor-pointer">
            <User className="h-4 w-4" />
            <span>Profile</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/orders" className="flex items-center space-x-2 cursor-pointer">
            <Clock className="h-4 w-4" />
            <span>Orders</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/offers" className="flex items-center space-x-2 cursor-pointer">
            <Percent className="h-4 w-4" />
            <span>Offers</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
          <LogOut className="h-4 w-4 mr-2" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AuthButtons() {
  return (
    <div className="flex items-center space-x-2">
      <Link href="/login">
        <Button variant="outline" className="border-2 border-orange-200 hover:border-orange-300">
          Login
        </Button>
      </Link>
      <Link href="/signup">
        <Button className="bg-orange-500 hover:bg-orange-600">Sign Up</Button>
      </Link>
    </div>
  )
}