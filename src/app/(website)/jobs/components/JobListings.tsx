"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Clock, DollarSign, Building, ChevronDown } from "lucide-react";
import { useGetJobsQuery } from "@/redux/features/jobApi";
import { Skeleton } from "@/components/ui/skeleton";

interface JobListingsProps {
  filters: any;
  currentPage: number;
  jobsPerPage: number;
  sortBy: string;
  onPageChange: (page: number) => void;
  onSortChange: (sort: string) => void;
}

// Using API types; no local mock type

export function JobListings({
  filters,
  currentPage,
  jobsPerPage,
  sortBy,
  onPageChange,
  onSortChange,
}: JobListingsProps) {
  // Map local filters to API JobFilters
  const apiFilters = useMemo(() => {
    const filtersOut: any = {
      searchTerm: filters.query || undefined,
      location: filters.location || undefined,
      type: filters.jobType?.[0] || undefined,
      minSalary: Array.isArray(filters.salaryRange)
        ? filters.salaryRange[0]
        : undefined,
      maxSalary: Array.isArray(filters.salaryRange)
        ? filters.salaryRange[1]
        : undefined,
      skills: filters.tags && filters.tags.length ? filters.tags : undefined,
      page: currentPage,
      limit: jobsPerPage,
      sortBy: sortBy,
    };
    console.log("API Filters being sent:", filtersOut);
    return filtersOut;
  }, [filters, currentPage, jobsPerPage, sortBy]);

  const { data, isLoading, isError } = useGetJobsQuery(apiFilters);
  const jobs = data?.data?.data || [];
  const meta = data?.data?.meta;
  const totalJobs = meta?.total || 0;
  const totalPages = meta?.totalPages || 0;
  const startIndex =
    totalJobs === 0
      ? 0
      : ((meta?.page || 1) - 1) * (meta?.limit || jobsPerPage);
  const endIndex = Math.min(
    startIndex + (meta?.limit || jobsPerPage),
    totalJobs
  );

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      "Full Time": "bg-blue-100 text-blue-600 border-blue-200",
      "Part Time": "bg-green-100 text-green-600 border-green-200",
      Freelance: "bg-purple-100 text-purple-600 border-purple-200",
      Temporary: "bg-orange-100 text-orange-600 border-orange-200",
      Private: "bg-gray-100 text-gray-600 border-gray-200",
      Urgent: "bg-yellow-100 text-yellow-600 border-yellow-200",
      Remote: "bg-indigo-100 text-indigo-600 border-indigo-200",
    };
    return colors[tag] || "bg-gray-100 text-gray-600 border-gray-200";
  };

  return (
    <div className="space-y-6">
      {/* Header with count and sorting */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Show {Math.min(endIndex, totalJobs)} jobs
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Showing {startIndex + 1}-{Math.min(endIndex, totalJobs)} of{" "}
            {totalJobs} jobs
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="relevance">Relevance (default)</option>
                <option value="date">Date Posted</option>
                <option value="salary">Salary</option>
                <option value="company">Company</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">All</span>
            <div className="relative">
              <select className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>All Jobs</option>
                <option>Featured</option>
                <option>Remote</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {isLoading &&
          Array.from({ length: jobsPerPage }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <div className="flex items-start space-x-4">
                <Skeleton className="w-12 h-12 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-64 mb-2" />
                  <Skeleton className="h-4 w-40 mb-1" />
                  <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
          ))}

        {!isLoading && isError && (
          <div className="text-center text-red-600 text-sm">
            Failed to load jobs.
          </div>
        )}

        {!isLoading && !isError && jobs.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Building className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No jobs found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or filters to find more jobs.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}

        {!isLoading &&
          !isError &&
          jobs.length > 0 &&
          jobs.map((job: any) => (
            <Link
              key={job.id}
              href={`/jobs/${job.id}`}
              className="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Company Logo */}
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
                    {job.company?.logo ? (
                      <img
                        src={job.company.logo}
                        alt={`${job.company?.name || "Company"} logo`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to company initial if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `<span class="text-gray-600 font-bold text-lg">${(job.company?.name || "J").charAt(0)}</span>`;
                          }
                        }}
                      />
                    ) : (
                      <span className="text-gray-600 font-bold text-lg">
                        {(job.company?.name || "J").charAt(0)}
                      </span>
                    )}
                  </div>

                  {/* Job Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                      {job.title}
                    </h3>

                    <div className="flex items-center text-sm text-gray-600 mt-1 space-x-4">
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-1" />
                        {job.company?.name || job.companyName || "Company"}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {job.location || job.address || "Remote"}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {new Date(job.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {(job.skills || [])
                        .slice(0, 5)
                        .map((tag: string, index: number) => (
                          <span
                            key={index}
                            className={`px-3 py-1 rounded-full text-xs font-medium border ${getTagColor(tag)}`}
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Salary */}
                <div className="text-right ml-4">
                  <div className="flex items-center text-lg font-semibold text-gray-900">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {job.salary ?? "Negotiable"}
                  </div>
                </div>
              </div>
            </Link>
          ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center space-y-4">
        {totalPages > 1 && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === pageNum
                      ? "bg-blue-600 text-white"
                      : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}

        <p className="text-sm text-gray-600">
          Showing {startIndex + 1}-{Math.min(endIndex, totalJobs)} of{" "}
          {totalJobs} jobs
        </p>
      </div>
    </div>
  );
}
