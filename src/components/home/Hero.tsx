"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import seeker from "../../../public/assets/seeker.jpg";
import hr from "../../../public/assets/hr.jpg";

import Image from "next/image";

export function Hero() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);

    // Build search parameters
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.append("searchTerm", searchTerm.trim());

    // Navigate to jobs page with search params
    const searchUrl = `/jobs${params.toString() ? `?${params.toString()}` : ""}`;
    router.push(searchUrl);

    // Reset loading state after navigation
    setTimeout(() => setIsSearching(false), 1000);
  };

  const handlePopularSearch = (term: string) => {
    setSearchTerm(term);
    // Auto-submit after setting the search term
    setTimeout(() => {
      const params = new URLSearchParams();
      params.append("searchTerm", term);
      router.push(`/jobs?${params.toString()}`);
    }, 100);
  };

  // Data-driven popular searches based on common job types and technologies
  const popularSearches = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack",
    "React",
    "Node.js",
    "Python",
    "JavaScript",
    "UI/UX Designer",
    "Product Manager",
    "Data Scientist",
  ];

  return (
    <section
      style={{
        backgroundImage: `url('/assets/heroBackground.png')`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        // backgroundAttachment: "fixed",
      }}
      className="relative min-h-[600px] lg:min-h-[700px]  overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="flex justify-between flex-col-reverse lg:flex-row items-center gap-8 min-h-[500px]">
          {/* Left Content */}
          <div className="space-y-8  animate-hero-content lg:w-[50%] w-full">
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                There Are <span className="text-primary font-bold">3000</span>
                <br />
                Postings Here For you!
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 max-w-md">
                Find Jobs, Employment & Career Opportunities
              </p>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col sm:flex-row gap-3 max-w-2xl">
                {/* Job Search Input */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Job title, keywords"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                  />
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  disabled={isSearching}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 whitespace-nowrap flex items-center justify-center min-w-[120px]"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    "Find Jobs"
                  )}
                </button>
              </div>
            </form>

            {/* Popular Searches */}
            <div className="space-y-3">
              <p className="text-sm text-gray-600 font-medium">
                Popular Searches :
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handlePopularSearch(search)}
                    className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors duration-200"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative lg:w-[50%] mx-auto grid w-full max-w-[280px] grid-cols-2 gap-2 sm:max-w-[320px] sm:gap-3 md:max-w-[400px] lg:mx-0 lg:max-w-[450px]">
            {/* First Image Block */}
            <div className="mt-3 h-[140px] w-full overflow-hidden rounded-xl sm:mt-6 sm:h-[160px] sm:rounded-2xl md:h-[180px] lg:h-[200px]">
              <Image
                src={seeker}
                alt="Seeker"
                className="h-full w-full object-cover"
                priority
              />
            </div>

            {/* 500+ Free Quizzes */}
            <div className="relative h-[140px] w-full overflow-hidden rounded-xl bg-gradient-to-br from-amber-100/50 to-amber-100 sm:h-[160px] sm:rounded-2xl md:h-[180px] lg:h-[200px]">
              <div className="absolute -right-[30px] -top-[60px] h-[120px] w-[120px] sm:-right-[35px] sm:-top-[70px] sm:h-[140px] sm:w-[140px] md:-right-[40px] md:-top-[80px] md:h-[160px] md:w-[160px] lg:-right-[45px] lg:-top-[90px] lg:h-[181px] lg:w-[181px]">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 182 182"
                  fill="none"
                >
                  <circle
                    cx="91"
                    cy="91"
                    r="91"
                    fill="#FFF7ED"
                    fillOpacity="0.5"
                  />
                </svg>
              </div>
              <div className="relative flex flex-col gap-1 px-3 pt-[50px] sm:gap-1.5 sm:px-4 sm:pt-[60px] md:pt-[75px] lg:px-5 lg:pt-[89px]">
                <h3 className="text-[28px] font-medium uppercase leading-[32px] tracking-[1px] text-black sm:text-[32px] sm:leading-[36px] sm:tracking-[1.2px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[52px] lg:tracking-[1.44px]">
                  5K+
                </h3>
                <p className="text-[11px] font-normal leading-4 tracking-[0.33px] text-[#070803] sm:text-[12px] sm:leading-5 sm:tracking-[0.36px] md:text-[13px] lg:text-[15px] lg:leading-6 lg:tracking-[0.45px]">
                  Company
                </p>
              </div>
            </div>

            {/* 1M+ Candidate*/}
            <div className="relative h-[140px] w-full overflow-hidden rounded-xl bg-gradient-to-br from-red-200/50 to-red-200 sm:h-[160px] sm:rounded-2xl md:h-[180px] lg:h-[200px]">
              <div className="absolute -right-[30px] -top-[60px] h-[120px] w-[120px] sm:-right-[35px] sm:-top-[70px] sm:h-[140px] sm:w-[140px] md:-right-[40px] md:-top-[80px] md:h-[160px] md:w-[160px] lg:-right-[45px] lg:-top-[90px] lg:h-[181px] lg:w-[181px]">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 182 182"
                  fill="none"
                >
                  <circle
                    cx="91"
                    cy="91"
                    r="91"
                    fill="#FFE4E6"
                    fillOpacity="0.5"
                  />
                </svg>
              </div>
              <div className="relative flex flex-col gap-1 px-3 pt-[50px] sm:gap-1.5 sm:px-4 sm:pt-[60px] md:pt-[75px] lg:px-5 lg:pt-[89px]">
                <h3 className="text-[28px] font-medium uppercase leading-[32px] tracking-[1px] text-black sm:text-[32px] sm:leading-[36px] sm:tracking-[1.2px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[52px] lg:tracking-[1.44px]">
                  2M+
                </h3>
                <p className="text-[11px] font-normal leading-4 tracking-[0.33px] text-[#070803] sm:text-[12px] sm:leading-5 sm:tracking-[0.36px] md:text-[13px] lg:text-[15px] lg:leading-6 lg:tracking-[0.45px]">
                  Candidate
                </p>
              </div>
            </div>

            {/* 250+ Participants Everyday */}
            <div className="relative mt-[-12px] h-[140px] w-full overflow-hidden rounded-xl sm:mt-[-16px] sm:h-[160px] sm:rounded-2xl md:mt-[-20px] md:h-[180px] lg:mt-[-24px] lg:h-[200px] bg-gradient-to-br from-[#E1D2F680]/50 to-[#E1D2F6]">
              {/* Avatars */}
              <div className="flex h-full w-full">
                <Image
                  src={hr}
                  alt="HR"
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
