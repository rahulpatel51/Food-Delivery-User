"use client"

import type React from "react"
import { useState } from "react"
import { Eye, EyeOff, Phone, Mail, Lock, Loader2, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone")
  const [isLoading, setIsLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState("")

  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    password: "",
    rememberMe: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSendOtp = () => {
    if (loginMethod === "phone" && formData.phone.length === 10) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        setOtpSent(true)
        toast({
          title: "OTP Sent!",
          description: "Please check your phone for the verification code",
        })
      }, 1500)
    } else if (loginMethod === "email" && formData.email) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        setOtpSent(true)
        toast({
          title: "OTP Sent!",
          description: "Please check your email for the verification code",
        })
      }, 1500)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Rahul Sharma",
          email: formData.email || "rahul.sharma@email.com",
          phone: formData.phone || "+91 9876543210",
          avatar: "/placeholder.svg?height=100&width=100",
        }),
      )

      toast({
        title: "Login successful!",
        description: "Welcome back to FEASTO",
      })
      router.push("/")
    }, 1500)
  }

  const handleOtpVerify = () => {
    if (otp.length === 6) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        localStorage.setItem("isAuthenticated", "true")
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: "Rahul Sharma",
            email: formData.email || "rahul.sharma@email.com",
            phone: formData.phone || "+91 9876543210",
            avatar: "/placeholder.svg?height=100&width=100",
          }),
        )

        toast({
          title: "Login successful!",
          description: "Welcome back to FEASTO",
        })
        router.push("/")
      }, 1500)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 py-12 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome Back to FEASTO</h1>
          <p className="text-xl md:text-2xl mb-8">Your favorite food experiences await</p>
          <div className="w-24 h-2 bg-white bg-opacity-50 mx-auto rounded-full"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column - Benefits */}
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Quick Access</h3>
              <p className="text-gray-600">Get back to your favorite restaurants and dishes faster</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Secure Login</h3>
              <p className="text-gray-600">Your account is protected with industry-standard security</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Order History</h3>
              <p className="text-gray-600">Access your previous orders and reorder with one click</p>
            </div>
          </div>

          <div className="hidden md:block">
            <Image 
              src="/images/feasto-logo.png" 
              alt="Food delivery" 
              width={500} 
              height={400} 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Right Column - Login Form */}
        <div>
          <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-6 flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-green-500 rounded-full flex items-center justify-center mb-3">
                  <Image src="/images/feasto-logo.png" alt="FEASTO Logo" width={50} height={50} className="w-12 h-12" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Sign In to Your Account</CardTitle>
                <CardDescription className="text-gray-600">
                  {otpSent ? "Enter your verification code" : "Access your food journey"}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="px-6 pb-6">
              {!otpSent ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <Tabs value={loginMethod} onValueChange={(value) => setLoginMethod(value as "phone" | "email")}>
                    <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                      <TabsTrigger
                        value="phone"
                        className="flex items-center space-x-2 data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Phone</span>
                      </TabsTrigger>
                      <TabsTrigger
                        value="email"
                        className="flex items-center space-x-2 data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Email</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="phone" className="space-y-4 mt-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-700 font-medium">
                          Phone Number
                        </Label>
                        <div className="flex">
                          <div className="flex items-center px-4 border border-r-0 rounded-l-lg bg-gray-50 border-gray-300">
                            <span className="text-sm text-gray-600 font-medium">+91</span>
                          </div>
                          <div className="relative flex-1">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="Enter your phone number"
                              className="rounded-l-none pl-10 h-12 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                              value={formData.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                              maxLength={10}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="email" className="space-y-4 mt-6">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700 font-medium">
                          Email Address
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            className="pl-10 h-12 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700 font-medium">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="pl-10 pr-12 h-12 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="remember"
                        className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                        checked={formData.rememberMe}
                        onChange={(e) => handleInputChange("rememberMe", e.target.checked)}
                        title="Remember me"
                      />
                      <Label htmlFor="remember" className="text-sm text-gray-600">
                        Remember me
                      </Label>
                    </div>
                    <Link href="/forgot-password" className="text-sm text-orange-600 hover:text-orange-700 font-medium">
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="space-y-3 mt-6">
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 h-12 text-lg font-semibold"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          Signing In...
                        </>
                      ) : (
                        "Sign In with Password"
                      )}
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Or</span>
                      </div>
                    </div>

                    <Button
                      onClick={handleSendOtp}
                      variant="outline"
                      className="w-full h-12 text-lg font-semibold border-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50"
                      disabled={
                        isLoading ||
                        (loginMethod === "phone" && formData.phone.length !== 10) ||
                        (loginMethod === "email" && !formData.email)
                      }
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          Sending OTP...
                        </>
                      ) : (
                        `Sign In with OTP`
                      )}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <p className="text-gray-600">
                      We've sent a 6-digit code to {loginMethod === "phone" ? `+91 ${formData.phone}` : formData.email}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-gray-700 font-medium">
                      Enter OTP
                    </Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="Enter 6-digit code"
                      className="text-center text-2xl tracking-widest h-14 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      maxLength={6}
                    />
                  </div>

                  <Button
                    onClick={handleOtpVerify}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 h-12 text-lg font-semibold"
                    disabled={isLoading || otp.length !== 6}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </Button>

                  <div className="text-center">
                    <Button
                      variant="ghost"
                      onClick={() => setOtpSent(false)}
                      className="text-orange-600 hover:text-orange-700"
                    >
                      Back to Login
                    </Button>
                  </div>
                </div>
              )}

              {!otpSent && (
                <>
                  <div className="relative mt-8">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">Or continue with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <Button variant="outline" className="w-full h-12 border-2 border-gray-200 hover:border-gray-300">
                      <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.79 15.71 17.57V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.71 17.57C14.73 18.23 13.48 18.63 12 18.63C9.13 18.63 6.72 16.69 5.82 14.09H2.14V16.94C3.94 20.53 7.65 23 12 23Z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.82 14.09C5.6 13.43 5.48 12.73 5.48 12C5.48 11.27 5.6 10.57 5.82 9.91V7.06H2.14C1.41 8.55 1 10.22 1 12C1 13.78 1.41 15.45 2.14 16.94L5.82 14.09Z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.37C13.54 5.37 14.93 5.91 16.03 6.95L19.22 3.76C17.45 2.09 14.97 1 12 1C7.65 1 3.94 3.47 2.14 7.06L5.82 9.91C6.72 7.31 9.13 5.37 12 5.37Z"
                          fill="#EA4335"
                        />
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" className="w-full h-12 border-2 border-gray-200 hover:border-gray-300">
                      <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M24 12.073C24 5.40365 18.629 0 12 0C5.37097 0 0 5.40365 0 12.073C0 18.0988 4.38823 23.0935 10.125 24V15.563H7.07661V12.073H10.125V9.41306C10.125 6.38751 11.9153 4.71627 14.6574 4.71627C15.9706 4.71627 17.3439 4.95189 17.3439 4.95189V7.92146H15.8303C14.34 7.92146 13.875 8.85225 13.875 9.8069V12.073H17.2031L16.6708 15.563H13.875V24C19.6118 23.0935 24 18.0988 24 12.073Z"
                          fill="#1877F2"
                        />
                      </svg>
                      Facebook
                    </Button>
                  </div>

                  <p className="text-center text-sm text-gray-600 mt-6">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-orange-600 hover:text-orange-700 font-semibold">
                      Sign up now
                    </Link>
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}