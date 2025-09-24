"use client"

import { Calendar, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

export default function BlogPage() {
  const featuredPost = {
    id: "1",
    title: "The Future of Food Delivery: AI and Automation",
    excerpt:
      "Explore how artificial intelligence and automation are revolutionizing the food delivery industry, making it faster, more efficient, and more personalized than ever before.",
    content: "The food delivery industry is undergoing a massive transformation...",
    author: "Priya Sharma",
    authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    date: "December 15, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=500&fit=crop",
    category: "Technology",
    tags: ["AI", "Automation", "Future", "Innovation"],
  }

  const blogPosts = [
    {
      id: "2",
      title: "10 Tips for Restaurant Partners to Increase Orders",
      excerpt:
        "Discover proven strategies that successful restaurant partners use to boost their online orders and grow their business.",
      author: "Rajesh Kumar",
      authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      date: "December 12, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      category: "Business",
      tags: ["Restaurant", "Growth", "Tips"],
    },
    {
      id: "3",
      title: "Sustainable Food Delivery: Our Green Initiative",
      excerpt:
        "Learn about our commitment to environmental sustainability and the steps we're taking to reduce our carbon footprint.",
      author: "Sneha Gupta",
      authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      date: "December 10, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop",
      category: "Sustainability",
      tags: ["Environment", "Green", "Sustainability"],
    },
    {
      id: "4",
      title: "Behind the Scenes: How We Ensure Food Safety",
      excerpt:
        "Take a look at the comprehensive measures we implement to ensure every meal delivered meets the highest safety standards.",
      author: "Dr. Amit Patel",
      authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      date: "December 8, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      category: "Safety",
      tags: ["Food Safety", "Quality", "Health"],
    },
    {
      id: "5",
      title: "The Rise of Cloud Kitchens in India",
      excerpt:
        "Exploring the cloud kitchen revolution and how it's changing the restaurant industry landscape in India.",
      author: "Kavya Reddy",
      authorImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face",
      date: "December 5, 2024",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      category: "Industry",
      tags: ["Cloud Kitchen", "Trends", "India"],
    },
    {
      id: "6",
      title: "Customer Success Stories: Life-Changing Deliveries",
      excerpt:
        "Heartwarming stories from our customers about how FoodieExpress made a difference in their lives during challenging times.",
      author: "Ritu Agarwal",
      authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      date: "December 3, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      category: "Stories",
      tags: ["Customer Stories", "Impact", "Community"],
    },
  ]

  const categories = [
    { name: "All", count: 25 },
    { name: "Technology", count: 8 },
    { name: "Business", count: 6 },
    { name: "Sustainability", count: 4 },
    { name: "Safety", count: 3 },
    { name: "Industry", count: 4 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">FoodieExpress Blog</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Insights, stories, and updates from the world of food delivery. Stay informed about industry trends, company
            news, and helpful tips.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <Input
                placeholder="Search articles..."
                className="rounded-r-none border-white/20 bg-white/10 text-white placeholder:text-white/70"
              />
              <Button className="rounded-l-none bg-white text-indigo-600 hover:bg-gray-100">Search</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Article</h2>
            <p className="text-xl text-gray-600">Our latest and most popular content</p>
          </div>
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-indigo-600">{featuredPost.category}</Badge>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-4 mb-4">
                  <Image
                    src={featuredPost.authorImage || "/placeholder.svg"}
                    alt={featuredPost.author}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="text-sm text-gray-600">
                    <p className="font-medium">{featuredPost.author}</p>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                      <Clock className="h-4 w-4 ml-2" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{featuredPost.title}</h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredPost.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer"
                      >
                        <span className="font-medium">{category.name}</span>
                        <Badge variant="secondary">{category.count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
                <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
                  <option>Sort by Date</option>
                  <option>Sort by Popularity</option>
                  <option>Sort by Category</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48">
                      <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                      <Badge className="absolute top-3 left-3 bg-indigo-600">{post.category}</Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Image
                          src={post.authorImage || "/placeholder.svg"}
                          alt={post.author}
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                        <div className="text-sm text-gray-600">
                          <p className="font-medium">{post.author}</p>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{post.date}</span>
                          </div>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {post.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {post.readTime}
                        </div>
                        <Button variant="outline" size="sm">
                          Read More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button size="lg" variant="outline">
                  Load More Articles
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Subscribe to our newsletter and never miss the latest insights, stories, and updates from FoodieExpress
          </p>
          <div className="max-w-md mx-auto flex">
            <Input
              placeholder="Enter your email"
              className="rounded-r-none border-white/20 bg-white/10 text-white placeholder:text-white/70"
            />
            <Button className="rounded-l-none bg-white text-indigo-600 hover:bg-gray-100">Subscribe</Button>
          </div>
          <p className="text-sm opacity-75 mt-4">No spam, unsubscribe at any time. We respect your privacy.</p>
        </div>
      </section>
    </div>
  )
}
