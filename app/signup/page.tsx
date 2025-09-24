"use client"

import { useState } from "react"
import { Eye, EyeOff, Phone, Mail, User, Lock, Loader2, CheckCircle, Shield } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"

export default function SignupPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [signupMethod, setSignupMethod] = useState<"phone" | "email">("phone")
  const [isLoading, setIsLoading] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState("")
  const [useOtpVerification, setUseOtpVerification] = useState(false)

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    if (field === "password") {
      checkPasswordStrength(value as string)
    }

    if (field === "confirmPassword" || (field === "password" && formData.confirmPassword)) {
      setPasswordMatch(field === "password" ? value === formData.confirmPassword : formData.password === value)
    }
  }

  const checkPasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength += 1
    if (/[A-Z]/.test(password)) strength += 1
    if (/[0-9]/.test(password)) strength += 1
    if (/[^A-Za-z0-9]/.test(password)) strength += 1
    setPasswordStrength(strength)
  }

  const getStrengthColor = () => {
    switch (passwordStrength) {
      case 0: return "bg-gray-200"
      case 1: return "bg-red-500"
      case 2: return "bg-orange-500"
      case 3: return "bg-yellow-500"
      case 4: return "bg-green-500"
      default: return "bg-gray-200"
    }
  }

  const getStrengthText = () => {
    switch (passwordStrength) {
      case 0: return ""
      case 1: return "Weak"
      case 2: return "Fair"
      case 3: return "Good"
      case 4: return "Strong"
      default: return ""
    }
  }

  const handleSendOtp = async () => {
    if (!formData.fullName || !formData.password || !formData.agreeTerms) {
      toast({
        title: "Please fill all required fields",
        description: "Complete your profile and agree to terms",
        variant: "destructive",
      })
      return
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const payload = {
        [signupMethod === "phone" ? "phone" : "email"]: 
          signupMethod === "phone" ? formData.phone : formData.email
      }

      const response = await fetch('http://localhost:5000/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to send OTP")
      }

      setOtpSent(true)
      toast({
        title: "OTP Sent!",
        description: `Verification code sent to your ${signupMethod}`,
      })
    } catch (error) {
      toast({
        title: "Failed to send OTP",
        description: (error instanceof Error ? error.message : "Please try again later"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.fullName || !formData.password || !formData.agreeTerms) {
      toast({
        title: "Please fill all required fields",
        description: "Complete your profile and agree to terms",
        variant: "destructive",
      })
      return
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match",
        variant: "destructive",
      })
      return
    }

    if (useOtpVerification && !otpSent) {
      await handleSendOtp()
      return
    }

    if (useOtpVerification && otp.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the 6-digit verification code",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      // If OTP verification is enabled, verify OTP first
      if (useOtpVerification) {
        const verifyPayload = {
          [signupMethod === "phone" ? "phone" : "email"]: 
            signupMethod === "phone" ? formData.phone : formData.email,
          otp
        }

        const verifyResponse = await fetch('http://localhost:5000/api/auth/verify-otp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(verifyPayload)
        })

        const verifyData = await verifyResponse.json()

        if (!verifyResponse.ok) {
          throw new Error(verifyData.message || "OTP verification failed")
        }
      }

      // Register the user
      const registerPayload = {
        name: formData.fullName,
        [signupMethod === "phone" ? "phone" : "email"]: 
          signupMethod === "phone" ? formData.phone : formData.email,
        password: formData.password
      }

      const registerResponse = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerPayload)
      })

      const registerData = await registerResponse.json()

      if (!registerResponse.ok) {
        throw new Error(registerData.message || "Registration failed")
      }

      // Store tokens and user data
      localStorage.setItem("accessToken", registerData.accessToken)
      localStorage.setItem("refreshToken", registerData.refreshToken)
      localStorage.setItem("user", JSON.stringify(registerData.user))

      toast({
        title: "Account created successfully!",
        description: "Welcome to FEASTO",
      })
      
      router.push("/")
    } catch (error) {
      toast({
        title: "Registration failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 py-12 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Join the FEASTO Community</h1>
          <p className="text-xl md:text-2xl mb-8">Discover amazing food experiences near you</p>
          <div className="w-24 h-2 bg-white bg-opacity-50 mx-auto rounded-full"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column - Benefits */}
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Fast Delivery</h3>
              <p className="text-gray-600">Get your food delivered in under 30 minutes or get it for free</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Exclusive Deals</h3>
              <p className="text-gray-600">Special discounts and offers only for registered members</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Premium Rewards</h3>
              <p className="text-gray-600">Earn points with every order and redeem for free meals</p>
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

        {/* Right Column - Signup Form */}
        <div>
          <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-6 flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-green-500 rounded-full flex items-center justify-center mb-3">
                  <Image 
                    src="/images/feasto-logo.png" 
                    alt="FEASTO Logo" 
                    width={50} 
                    height={50} 
                    className="w-12 h-12" 
                  />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Create Your Account</CardTitle>
                <CardDescription className="text-gray-600">
                  {otpSent ? "Verify your account" : "Join us today to start your food journey"}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="px-6 pb-6">
              <form onSubmit={handleSignup}>
                {!otpSent ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-gray-700 font-medium">
                        Full Name *
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="fullName"
                          type="text"
                          placeholder="Enter your full name"
                          className="pl-10 h-12 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange("fullName", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <Tabs value={signupMethod} onValueChange={(value) => setSignupMethod(value as "phone" | "email")}>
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

                      <TabsContent value="phone" className="space-y-4 mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-gray-700 font-medium">
                            Phone Number *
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
                                required={signupMethod === "phone"}
                              />
                            </div>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="email" className="space-y-4 mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-gray-700 font-medium">
                            Email Address *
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
                              required={signupMethod === "email"}
                            />
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-gray-700 font-medium">
                        Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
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
                      {formData.password && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between mb-1">
                            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${getStrengthColor()} transition-all`}
                                style={{ width: `${passwordStrength * 25}%` }}
                              ></div>
                            </div>
                            <span className="ml-2 text-xs font-medium">{getStrengthText()}</span>
                          </div>
                          <p className="text-xs text-gray-500">
                            Use 8+ characters with a mix of letters, numbers & symbols
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">
                        Confirm Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          className={`pl-10 pr-12 h-12 border-gray-300 focus:border-orange-500 focus:ring-orange-500 ${
                            !passwordMatch && formData.confirmPassword ? "border-red-500 focus:ring-red-500" : ""
                          }`}
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {!passwordMatch && formData.confirmPassword && (
                        <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
                      )}
                      {passwordMatch && formData.confirmPassword && (
                        <div className="flex items-center space-x-1 text-green-600 text-xs mt-1">
                          <CheckCircle className="h-3 w-3" />
                          <span>Passwords match</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-start space-x-3 mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <input
                        type="checkbox"
                        id="terms"
                        className="mt-1 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                        checked={formData.agreeTerms}
                        onChange={(e) => handleInputChange("agreeTerms", e.target.checked)}
                        required
                        title="Agree to Terms of Service and Privacy Policy"
                        placeholder="Agree to Terms"
                      />
                      <Label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed">
                        I agree to the{" "}
                        <Link href="/terms" className="text-orange-600 hover:text-orange-700 font-medium">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-orange-600 hover:text-orange-700 font-medium">
                          Privacy Policy
                        </Link>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <input
                        type="checkbox"
                        id="otp-verification"
                        className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                        checked={useOtpVerification}
                        onChange={(e) => setUseOtpVerification(e.target.checked)}
                        title="Enable OTP Verification"
                        placeholder="Enable OTP Verification"
                      />
                      <Label htmlFor="otp-verification" className="text-sm text-gray-700 leading-relaxed">
                        Enable OTP Verification (Optional)
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 h-12 text-lg font-semibold"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          {useOtpVerification ? "Sending OTP..." : "Creating Account..."}
                        </>
                      ) : (
                        useOtpVerification ? "Send OTP" : "Create Account"
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shield className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Verify Your Account</h3>
                      <p className="text-gray-600">
                        We've sent a 6-digit code to {signupMethod === "phone" ? `+91 ${formData.phone}` : formData.email}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="otp" className="text-gray-700 font-medium">
                        Enter Verification Code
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
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 h-12 text-lg font-semibold"
                      disabled={isLoading || otp.length !== 6}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        "Verify & Create Account"
                      )}
                    </Button>

                    <div className="text-center">
                      <Button
                        variant="ghost"
                        onClick={() => setOtpSent(false)}
                        className="text-orange-600 hover:text-orange-700"
                      >
                        Back to Registration
                      </Button>
                    </div>
                  </div>
                )}
              </form>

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
                    Already have an account?{" "}
                    <Link href="/login" className="text-orange-600 hover:text-orange-700 font-semibold">
                      Sign in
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