"use client"

import { MapPin, Clock, Users, Briefcase, Heart, Award, Coffee, Gamepad2, Dumbbell } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function CareersPage() {
  const benefits = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs",
    },
    {
      icon: <Coffee className="h-8 w-8" />,
      title: "Work-Life Balance",
      description: "Flexible working hours, remote work options, and unlimited PTO",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Growth & Learning",
      description: "Learning stipend, conference attendance, and career development programs",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Inclusive Culture",
      description: "Diverse and inclusive workplace where everyone belongs and thrives",
    },
    {
      icon: <Gamepad2 className="h-8 w-8" />,
      title: "Fun at Work",
      description: "Game rooms, team outings, celebration events, and office snacks",
    },
    {
      icon: <Dumbbell className="h-8 w-8" />,
      title: "Fitness & Recreation",
      description: "Gym memberships, sports facilities, and recreational activities",
    },
  ]

  const openings = [
    {
      title: "Senior Software Engineer",
      department: "Engineering",
      location: "Mumbai, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Build scalable backend systems and APIs for our food delivery platform",
      skills: ["Node.js", "React", "MongoDB", "AWS"],
    },
    {
      title: "Product Manager",
      department: "Product",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "4-6 years",
      description: "Drive product strategy and roadmap for our mobile applications",
      skills: ["Product Strategy", "Analytics", "User Research", "Agile"],
    },
    {
      title: "UX/UI Designer",
      department: "Design",
      location: "Delhi, India",
      type: "Full-time",
      experience: "2-4 years",
      description: "Create beautiful and intuitive user experiences for our platform",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
    },
    {
      title: "Data Scientist",
      department: "Data & Analytics",
      location: "Hyderabad, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Analyze data to drive business insights and improve user experience",
      skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    },
    {
      title: "Marketing Manager",
      department: "Marketing",
      location: "Mumbai, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Lead digital marketing campaigns and brand initiatives",
      skills: ["Digital Marketing", "Analytics", "Brand Management", "Content Strategy"],
    },
    {
      title: "Operations Manager",
      department: "Operations",
      location: "Chennai, India",
      type: "Full-time",
      experience: "4-6 years",
      description: "Optimize delivery operations and partner relationships",
      skills: ["Operations", "Analytics", "Process Improvement", "Team Management"],
    },
  ]

  const departments = [
    { name: "Engineering", count: 45, color: "bg-blue-100 text-blue-800" },
    { name: "Product", count: 12, color: "bg-green-100 text-green-800" },
    { name: "Design", count: 8, color: "bg-purple-100 text-purple-800" },
    { name: "Marketing", count: 15, color: "bg-orange-100 text-orange-800" },
    { name: "Operations", count: 25, color: "bg-red-100 text-red-800" },
    { name: "Data & Analytics", count: 10, color: "bg-indigo-100 text-indigo-800" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Amazing Team</h1>
              <p className="text-xl mb-8 leading-relaxed">
                Be part of a mission to revolutionize food delivery. Work with passionate people, cutting-edge
                technology, and make a real impact on millions of lives.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
                  View Open Positions
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4"
                >
                  Learn About Culture
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
                alt="Team at work"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Work With Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in creating an environment where our team can do their best work and grow their careers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white"
              >
                <CardContent className="p-0">
                  <div className="text-blue-600 flex justify-center mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Departments</h2>
            <p className="text-xl text-gray-600">Explore opportunities across different teams</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {departments.map((dept, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <h3 className="font-semibold mb-2">{dept.name}</h3>
                  <Badge className={dept.color}>{dept.count} openings</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your next career opportunity with us</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {openings.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                      <CardDescription className="text-base">{job.description}</CardDescription>
                    </div>
                    <Badge variant="outline">{job.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Briefcase className="h-4 w-4" />
                        <span>{job.department}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{job.experience}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Required Skills:</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Culture</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  At FoodieExpress, we believe that great products come from great teams. Our culture is built on
                  collaboration, innovation, and mutual respect.
                </p>
                <p>
                  We encourage experimentation, celebrate failures as learning opportunities, and always put our
                  customers and team members first.
                </p>
                <p>
                  Whether you're working from our offices or remotely, you'll be part of a supportive community that
                  values diversity, creativity, and personal growth.
                </p>
              </div>
              <Button size="lg" className="mt-8 bg-blue-600 hover:bg-blue-700">
                Learn More About Our Culture
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=300&fit=crop"
                alt="Team collaboration"
                width={300}
                height={300}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=300&h=300&fit=crop"
                alt="Office environment"
                width={300}
                height={300}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&h=300&fit=crop"
                alt="Team meeting"
                width={300}
                height={300}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=300&fit=crop"
                alt="Team celebration"
                width={300}
                height={300}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Us?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Don't see a role that fits? We're always looking for talented people. Send us your resume and let's talk!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
              Send Your Resume
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4"
            >
              Contact HR Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
