"use client"

import { useState } from "react"
import { MapPin, CreditCard, Wallet, Clock, Shield, CheckCircle, Plus, Edit } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  restaurant: string
  image: string
}

interface Address {
  id: string
  type: "home" | "work" | "other"
  address: string
  landmark?: string
  isDefault: boolean
}

export default function CheckoutPage() {
  const router = useRouter()
  const [selectedAddress, setSelectedAddress] = useState("1")
  const [selectedPayment, setSelectedPayment] = useState("card")
  const [promoCode, setPromoCode] = useState("")
  const [isPromoApplied, setIsPromoApplied] = useState(false)
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false)

  const cartItems: CartItem[] = [
    {
      id: "1",
      name: "Margherita Pizza",
      price: 299,
      quantity: 2,
      restaurant: "Domino's Pizza",
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=100&h=100&fit=crop",
    },
    {
      id: "2",
      name: "Garlic Bread",
      price: 149,
      quantity: 1,
      restaurant: "Domino's Pizza",
      image: "https://images.unsplash.com/photo-1619985632461-f33748ef8f3e?w=100&h=100&fit=crop",
    },
  ]

  const addresses: Address[] = [
    {
      id: "1",
      type: "home",
      address: "123 Main Street, Andheri West, Mumbai - 400058",
      landmark: "Near Metro Station",
      isDefault: true,
    },
    {
      id: "2",
      type: "work",
      address: "456 Business Park, Bandra Kurla Complex, Mumbai - 400051",
      landmark: "Tower B, 5th Floor",
      isDefault: false,
    },
  ]

  const paymentMethods = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: <CreditCard className="h-5 w-5" />,
      description: "Visa, Mastercard, RuPay",
    },
    {
      id: "upi",
      name: "UPI",
      icon: <Wallet className="h-5 w-5" />,
      description: "PhonePe, Google Pay, Paytm",
    },
    {
      id: "wallet",
      name: "Wallet",
      icon: <Wallet className="h-5 w-5" />,
      description: "Paytm, Amazon Pay",
    },
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: <Shield className="h-5 w-5" />,
      description: "Pay when you receive",
    },
  ]

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const deliveryFee = 29
  const platformFee = 5
  const gst = Math.round((subtotal + deliveryFee + platformFee) * 0.05)
  const discount = isPromoApplied ? 50 : 0
  const total = subtotal + deliveryFee + platformFee + gst - discount

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "save50") {
      setIsPromoApplied(true)
    }
  }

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

  const handlePlaceOrder = () => {
    // In a real app, you would process the payment here
    setIsOrderConfirmed(true)
    
    // Clear cart and redirect after 3 seconds
    setTimeout(() => {
      router.push("/orders")
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-green-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/" className="inline-block mb-4">
            <Image 
              src="/images/feasto-logo.png" 
              alt="FEASTO" 
              width={80} 
              height={80} 
              className="w-20 h-20 mx-auto"
            />
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Secure Checkout</h1>
          <p className="text-xl mb-6">Complete your order with confidence</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Shield className="h-4 w-4 mr-1" />
              Payment Protection
            </Badge>
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <Clock className="h-4 w-4 mr-1" />
              Fast Delivery
            </Badge>
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              <CheckCircle className="h-4 w-4 mr-1" />
              Easy Returns
            </Badge>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-semibold">Checkout</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Shield className="h-4 w-4" />
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-orange-500" />
                  <span>Delivery Address</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                  <div className="space-y-4">
                    {addresses.map((address) => (
                      <div 
                        key={address.id} 
                        className={`flex items-start space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedAddress === address.id ? "border-orange-300 bg-orange-50" : "hover:bg-gray-50"
                        }`}
                        onClick={() => setSelectedAddress(address.id)}
                      >
                        <RadioGroupItem 
                          value={address.id} 
                          id={address.id} 
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <Label htmlFor={address.id} className="cursor-pointer">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-lg">{getAddressIcon(address.type)}</span>
                              <span className="font-medium capitalize">{address.type}</span>
                              {address.isDefault && (
                                <Badge variant="secondary" className="text-xs">
                                  Default
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{address.address}</p>
                            {address.landmark && (
                              <p className="text-xs text-gray-500 mt-1">
                                <span className="font-medium">Landmark:</span> {address.landmark}
                              </p>
                            )}
                          </Label>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
                <Button variant="outline" className="mt-4 w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Address
                </Button>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="h-5 w-5 text-orange-500" />
                  <span>Payment Method</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div 
                        key={method.id} 
                        className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedPayment === method.id ? "border-orange-300 bg-orange-50" : "hover:bg-gray-50"
                        }`}
                        onClick={() => setSelectedPayment(method.id)}
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="text-orange-500">{method.icon}</div>
                          <div>
                            <Label htmlFor={method.id} className="font-medium cursor-pointer">
                              {method.name}
                            </Label>
                            <p className="text-sm text-gray-500">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </RadioGroup>

                {/* Card Details (if card is selected) */}
                {selectedPayment === "card" && (
                  <div className="mt-6 space-y-4 p-4 bg-gray-50 rounded-lg border">
                    <h3 className="font-medium">Card Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div>
                        <Label htmlFor="cardName">Cardholder Name</Label>
                        <Input id="cardName" placeholder="John Doe" />
                      </div>
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Promo Code */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle>Apply Promo Code</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button 
                    onClick={applyPromoCode} 
                    disabled={isPromoApplied}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {isPromoApplied ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Applied
                      </>
                    ) : "Apply"}
                  </Button>
                </div>
                {isPromoApplied && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2 text-green-700">
                      <CheckCircle className="h-4 w-4" />
                      <span className="font-medium">Promo code applied! You saved ₹50</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6 border-0 shadow-sm">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle>Order Summary</CardTitle>
                <CardDescription>Review your order details</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  <h3 className="font-medium">Your Order ({cartItems.length})</h3>
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-500">{item.restaurant}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-sm">Qty: {item.quantity}</span>
                          <span className="font-medium">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                {/* Bill Details */}
                <div className="space-y-3">
                  <h3 className="font-medium">Bill Details</h3>
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Platform Fee</span>
                    <span>₹{platformFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>GST (5%)</span>
                    <span>₹{gst}</span>
                  </div>
                  {isPromoApplied && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-orange-600">₹{total}</span>
                  </div>
                </div>

                {/* Delivery Time */}
                <div className="mt-6 p-3 bg-orange-50 rounded-lg border border-orange-100">
                  <div className="flex items-center space-x-2 text-orange-700">
                    <Clock className="h-4 w-4" />
                    <span className="font-medium">Estimated delivery: 25-30 mins</span>
                  </div>
                </div>

                {/* Place Order Button */}
                <Button 
                  onClick={handlePlaceOrder}
                  className="w-full mt-6 bg-orange-500 hover:bg-orange-600 h-12 text-lg font-semibold"
                >
                  Place Order • ₹{total}
                </Button>

                {/* Security Note */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center space-x-2 text-gray-600 text-sm">
                    <Shield className="h-4 w-4" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Order Confirmation Dialog */}
      <Dialog open={isOrderConfirmed} onOpenChange={setIsOrderConfirmed}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <div className="mx-auto flex flex-col items-center">
              <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
              <DialogTitle>Order Confirmed!</DialogTitle>
              <DialogDescription className="text-center">
                Your order has been placed successfully
              </DialogDescription>
            </div>
          </DialogHeader>
          <div className="text-center space-y-4">
            <p className="text-sm text-gray-500">
              Order ID: <span className="font-medium">FEASTO-{Math.floor(Math.random() * 1000000)}</span>
            </p>
            <p className="text-sm text-gray-500">
              Estimated delivery: <span className="font-medium">25-30 minutes</span>
            </p>
            <div className="pt-4">
              <p className="text-sm text-gray-500">
                You'll be redirected to your order history shortly...
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}