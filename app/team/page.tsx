"use client"

import { Linkedin, Twitter, Mail } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function TeamPage() {
  const leadership = [
    {
      name: "Rajesh Kumar",
      position: "CEO & Co-Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "Former VP at Flipkart with 15+ years in tech and e-commerce. Passionate about building products that impact millions.",
      linkedin: "#",
      twitter: "#",
      email: "rajesh@foodieexpress.com",
    },
    {
      name: "Priya Sharma",
      position: "CTO & Co-Founder",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      bio: "Ex-Google engineer with expertise in scalable systems. Led engineering teams at multiple unicorn startups.",
      linkedin: "#",
      twitter: "#",
      email: "priya@foodieexpress.com",
    },
    {
      name: "Amit Patel",
      position: "COO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      bio: "Operations expert with 12+ years at Amazon and Uber. Specializes in logistics and supply chain optimization.",
      linkedin: "#",
      twitter: "#",
      email: "amit@foodieexpress.com",
    },
    {
      name: "Sneha Gupta",
      position: "Chief Product Officer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Product leader with experience at Microsoft and Swiggy. Expert in user experience and product strategy.",
      linkedin: "#",
      twitter: "#",
      email: "sneha@foodieexpress.com",
    },
  ]

  const departments = [
    {
      name: "Engineering",
      head: "Vikram Singh",
      headImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
      teamSize: 45,
      description: "Building scalable, reliable systems that power millions of food deliveries",
      technologies: ["Node.js", "React", "Python", "AWS", "MongoDB"],
    },
    {
      name: "Product & Design",
      head: "Kavya Reddy",
      headImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face",
      teamSize: 20,
      description: "Creating intuitive experiences that delight our users and partners",
      technologies: ["Figma", "User Research", "Analytics", "A/B Testing"],
    },
    {
      name: "Data & Analytics",
      head: "Arjun Mehta",
      headImage: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=200&h=200&fit=crop&crop=face",
      teamSize: 15,
      description: "Turning data into insights that drive business decisions",
      technologies: ["Python", "SQL", "Machine Learning", "Tableau"],
    },
    {
      name: "Marketing",
      head: "Ritu Agarwal",
      headImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
      teamSize: 18,
      description: "Building brand awareness and driving customer acquisition",
      technologies: ["Digital Marketing", "Analytics", "Content Strategy"],
    },
  ]

  const advisors = [
    {
      name: "Dr. Anand Deshpande",
      position: "Chairman & Founder, Persistent Systems",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
      expertise: "Technology & Innovation",
    },
    {
      name: "Meena Ganesh",
      position: "Former CEO, Portea Medical",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
      expertise: "Healthcare & Operations",
    },
    {
      name: "Kunal Shah",
      position: "Founder, CRED",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      expertise: "Fintech & Product",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Meet Our Team</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            We're a diverse group of passionate individuals working together to revolutionize food delivery and create
            amazing experiences for millions of users.
          </p>
          <div className="flex items-center justify-center space-x-8 text-lg">
            <div>
              <div className="text-3xl font-bold">200+</div>
              <div className="opacity-90">Team Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold">15+</div>
              <div className="opacity-90">Departments</div>
            </div>
            <div>
              <div className="text-3xl font-bold">25+</div>
              <div className="opacity-90">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced leaders bring together decades of expertise from top technology companies
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <Image
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      width={150}
                      height={150}
                      className="rounded-full mx-auto shadow-lg"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-purple-600 font-medium mb-4">{leader.position}</p>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">{leader.bio}</p>
                  <div className="flex items-center justify-center space-x-3">
                    <Button size="sm" variant="outline" className="p-2">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="p-2">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="p-2">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Department Teams */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Departments</h2>
            <p className="text-xl text-gray-600">Each team brings unique expertise to deliver exceptional results</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <Image
                      src={dept.headImage || "/placeholder.svg"}
                      alt={dept.head}
                      width={80}
                      height={80}
                      className="rounded-full shadow-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{dept.name}</h3>
                      <p className="text-purple-600 font-medium mb-1">Led by {dept.head}</p>
                      <p className="text-gray-500 mb-4">{dept.teamSize} team members</p>
                      <p className="text-gray-600 mb-6 leading-relaxed">{dept.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {dept.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Advisors</h2>
            <p className="text-xl text-gray-600">Industry veterans who guide our strategic direction</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advisors.map((advisor, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0">
                <CardContent className="p-6">
                  <Image
                    src={advisor.image || "/placeholder.svg"}
                    alt={advisor.name}
                    width={120}
                    height={120}
                    className="rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-xl font-bold mb-1">{advisor.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{advisor.position}</p>
                  <p className="text-purple-600 font-medium">{advisor.expertise}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Culture</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  We believe that diverse teams build better products. Our team represents different backgrounds,
                  experiences, and perspectives, all united by a shared passion for innovation.
                </p>
                <p>
                  We foster an environment of continuous learning, where everyone is encouraged to grow, experiment, and
                  push boundaries. Failure is seen as a stepping stone to success.
                </p>
                <p>
                  Work-life balance isn't just a buzzword for us – it's a core value. We support flexible working
                  arrangements and prioritize the well-being of our team members.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=250&h=250&fit=crop"
                alt="Team collaboration"
                width={250}
                height={250}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=250&h=250&fit=crop"
                alt="Team meeting"
                width={250}
                height={250}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=250&h=250&fit=crop"
                alt="Office space"
                width={250}
                height={250}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=250&h=250&fit=crop"
                alt="Team celebration"
                width={250}
                height={250}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Want to Join Our Team?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            We're always looking for talented, passionate people who want to make a difference. Explore our open
            positions and become part of our journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4">
              View Open Positions
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4"
            >
              Learn About Our Culture
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
