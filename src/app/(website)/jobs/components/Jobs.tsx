"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { JobSearchBar } from "./JobSearchBar";
import { JobSidebar } from "./JobSidebar";
import { JobListings } from "./JobListings";

export default function Jobs() {
  const searchParams = useSearchParams();

  const [searchFilters, setSearchFilters] = useState({
    query: "",
    location: "",
    category: "",
    jobType: [],
    datePosted: "all",
    experienceLevel: [],
    salaryRange: [0, 1000000],
    tags: [],
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [jobsPerPage] = useState(12);
  const [sortBy, setSortBy] = useState("relevance");

  // Read URL parameters on component mount
  useEffect(() => {
    const searchTerm = searchParams.get("searchTerm");
    const location = searchParams.get("location");

    console.log("URL params:", { searchTerm, location });

    if (searchTerm || location) {
      const newFilters = {
        query: searchTerm || "",
        location: location || "",
      };
      console.log("Setting search filters:", newFilters);
      setSearchFilters((prev) => ({
        ...prev,
        ...newFilters,
      }));
    }
  }, [searchParams]);

  const handleSearchChange = (filters: any) => {
    setSearchFilters({ ...searchFilters, ...filters });
    setCurrentPage(1);
  };

  const handleFilterChange = (filters: any) => {
    setSearchFilters({ ...searchFilters, ...filters });
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchFilters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        {/* Search Bar Section */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl text-center font-bold text-gray-900 mb-6">
              Jobs
            </h1>
            <JobSearchBar
              onSearchChange={handleSearchChange}
              initialValues={{
                query: searchFilters.query,
                location: searchFilters.location,
                category: searchFilters.category,
              }}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <JobSidebar
                filters={searchFilters}
                onFilterChange={handleFilterChange}
              />
            </div>

            {/* Job Listings */}
            <div className="lg:col-span-3">
              <JobListings
                filters={searchFilters}
                currentPage={currentPage}
                jobsPerPage={jobsPerPage}
                sortBy={sortBy}
                onPageChange={handlePageChange}
                onSortChange={handleSortChange}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
