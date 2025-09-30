"use client";

import {
  Users,
  Target,
  Heart,
  Award,
  TrendingUp,
  Globe,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function About() {
  const stats = [
    { number: "50,000+", label: "Active Job Seekers", icon: Users },
    { number: "2,500+", label: "Companies", icon: Globe },
    { number: "15,000+", label: "Jobs Posted", icon: TrendingUp },
    { number: "95%", label: "Success Rate", icon: Award },
  ];

  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description:
        "We're committed to connecting talented individuals with meaningful career opportunities that align with their goals and values.",
    },
    {
      icon: Heart,
      title: "People-First",
      description:
        "Every decision we make puts job seekers and employers at the center, ensuring a positive experience for everyone.",
    },
    {
      icon: CheckCircle,
      title: "Quality Focused",
      description:
        "We maintain high standards for job postings and candidate profiles to ensure the best matches for both parties.",
    },
    {
      icon: Globe,
      title: "Inclusive Community",
      description:
        "We believe in creating opportunities for everyone, regardless of background, experience level, or location.",
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "SJ",
      color: "bg-blue-600",
      description: "15+ years in HR and talent acquisition",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "MC",
      color: "bg-green-600",
      description:
        "Former Google engineer with a passion for connecting people",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Product",
      image: "ER",
      color: "bg-purple-600",
      description: "Product strategist focused on user experience",
    },
    {
      name: "David Kim",
      role: "VP of Business Development",
      image: "DK",
      color: "bg-orange-600",
      description: "Building partnerships with leading companies",
    },
  ];

  const milestones = [
    {
      year: "2023",
      title: "Workify Founded",
      description:
        "Started with a vision to revolutionize job searching and recruitment",
    },
    {
      year: "2024",
      title: "First 1,000 Companies",
      description:
        "Reached our first major milestone with 1,000 companies on the platform",
    },
    {
      year: "2025",
      title: "AI-Powered Matching",
      description: "Launched our intelligent job matching algorithm",
    },
    {
      year: "2026",
      title: "Global Expansion",
      description: "Expanded to serve job seekers and companies worldwide",
    },
    {
      year: "2027",
      title: "50K+ Active Users",
      description: "Celebrating our growing community of professionals",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              About Workify
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to transform the way people find meaningful
              work and companies discover exceptional talent. Our platform
              bridges the gap between opportunity and aspiration.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              To create a world where every professional finds fulfilling work
              and every company discovers the perfect talent.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Connecting Dreams with Opportunities
                </h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Founded in 2020, Workify emerged from a simple observation:
                    the job market was broken. Traditional job boards were
                    cluttered with irrelevant listings, and the application
                    process was impersonal and inefficient.
                  </p>
                  <p>
                    We set out to create something different—a platform that
                    understands both job seekers and employers, using technology
                    to make meaningful connections that benefit everyone.
                  </p>
                  <p>
                    Today, we're proud to serve thousands of professionals and
                    companies worldwide, facilitating career growth and business
                    success through intelligent matching and seamless
                    experiences.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                  Our Vision
                </h4>
                <p className="text-gray-700">
                  To be the world's most trusted platform for career advancement
                  and talent acquisition, where every connection leads to mutual
                  success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, from product development
              to customer support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      {/* <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Behind Workify is a passionate team of professionals dedicated to
              transforming careers and businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div
                  className={`w-20 h-20 ${member.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <span className="text-white font-bold text-2xl">
                    {member.image}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* Timeline Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From a startup idea to a thriving platform, here are the key
              milestones in our growth story.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-start">
                  <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {milestone.year.slice(-2)}
                  </div>
                  <div className="ml-8 bg-gray-50 rounded-xl p-6 flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-blue-600 font-semibold text-lg">
                        {milestone.year}
                      </span>
                      <span className="mx-2 text-gray-400">•</span>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {milestone.title}
                      </h3>
                    </div>
                    <p className="text-gray-700">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you're looking for your next career opportunity or seeking
            exceptional talent, Workify is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={"/jobs"}>
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
                Find Jobs
              </button>
            </Link>
            <Link href={"/auth/login"}>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Join Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
