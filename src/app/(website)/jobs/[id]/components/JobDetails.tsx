"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Clock,
  DollarSign,
  Building,
  Calendar,
  User,
  Globe,
  Phone,
  Mail,
  BookmarkPlus,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { useGetJobByIdQuery, useGetJobsQuery } from "@/redux/features/jobApi";
import { useGetMyApplicationsQuery } from "@/redux/features/applicationApi";
import { Skeleton } from "@/components/ui/skeleton";
import { JobApplicationDialog } from "./JobApplicationDialog";
import { useAuth } from "@/contexts/AuthContext";

export default function JobDetails() {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isApplicationDialogOpen, setIsApplicationDialogOpen] = useState(false);
  const params = useParams();
  const jobId = params.id as string;
  const { user, isAuthenticated } = useAuth();

  // Fetch job details
  const {
    data: jobResponse,
    isLoading: isLoadingJob,
    isError: isJobError,
  } = useGetJobByIdQuery(jobId);
  const job = jobResponse?.data;

  // Fetch related jobs (first 3 jobs excluding current job)
  const { data: relatedJobsResponse, isLoading: isLoadingRelated } =
    useGetJobsQuery({
      page: 1,
      limit: 4, // Get 4 to exclude current job and show 3
    });

  const relatedJobs = useMemo(() => {
    if (!relatedJobsResponse?.data?.data || !job) return [];
    return relatedJobsResponse.data.data
      .filter((relatedJob) => relatedJob.id !== job.id)
      .slice(0, 3);
  }, [relatedJobsResponse, job]);

  // Fetch user's applications to check if already applied
  const { data: applicationsData } = useGetMyApplicationsQuery(
    {},
    {
      skip: !isAuthenticated || !user,
    }
  );
  const applications = applicationsData?.data || [];
  const hasApplied = useMemo(() => {
    return applications.some((app) => app.jobId === jobId);
  }, [applications, jobId]);

  // Loading state
  if (isLoadingJob) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-2 text-gray-600">Loading job details...</span>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isJobError || !job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Building className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Job not found
            </h1>
            <p className="text-gray-600 mb-6">
              The job you're looking for doesn't exist or has been removed.
            </p>
            <Link
              href="/jobs"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse all jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      "Full Time": "bg-blue-100 text-blue-600 border-blue-200",
      "Part Time": "bg-blue-100 text-blue-600 border-blue-200",
      Freelancer: "bg-blue-100 text-blue-600 border-blue-200",
      Temporary: "bg-blue-100 text-blue-600 border-blue-200",
      Private: "bg-green-100 text-green-600 border-green-200",
      Urgent: "bg-yellow-100 text-yellow-600 border-yellow-200",
    };
    return colors[tag] || "bg-gray-100 text-gray-600 border-gray-200";
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = `${job.title} at ${job.company?.name || "Company"}`;

    const shareUrls: { [key: string]: string } = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], "_blank", "width=600,height=400");
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Calculate time ago
  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const jobDate = new Date(dateString);
    const diffInHours = Math.floor(
      (now.getTime() - jobDate.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return formatDate(dateString);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            {/* Left: Job Info */}
            <div className="flex-1">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100 flex-shrink-0">
                  {job.company?.logo ? (
                    <img
                      src={job.company.logo}
                      alt={`${job.company?.name || "Company"} logo`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="text-gray-600 font-bold text-2xl">${(job.company?.name || "J").charAt(0)}</span>`;
                        }
                      }}
                    />
                  ) : (
                    <span className="text-gray-600 font-bold text-2xl">
                      {(job.company?.name || "J").charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                    {job.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Building className="w-4 h-4 mr-1" />
                      {job.company?.name || "Company"}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {job.location || "Remote"}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {getTimeAgo(job.createdAt)}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {job.salary
                        ? `$${job.salary.toLocaleString()}`
                        : "Negotiable"}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getTagColor(job.type || "Full Time")}`}
                    >
                      {job.type || "Full Time"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex gap-3 lg:flex-col lg:items-end">
              {!isAuthenticated ? (
                <Link
                  href="/auth/login"
                  className="flex-1 lg:flex-none bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 text-center"
                >
                  Login to Apply
                </Link>
              ) : user?.role !== "jobSeeker" ? (
                <button
                  disabled
                  className="flex-1 lg:flex-none bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold cursor-not-allowed"
                >
                  Only Job Seekers Can Apply
                </button>
              ) : hasApplied ? (
                <button
                  disabled
                  className="flex-1 lg:flex-none bg-green-600 text-white px-8 py-3 rounded-lg font-semibold cursor-not-allowed"
                >
                  ✓ Applied Successfully
                </button>
              ) : (
                <button
                  onClick={() => setIsApplicationDialogOpen(true)}
                  className="flex-1 lg:flex-none bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Apply for job
                </button>
              )}
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-3 rounded-lg border transition-colors duration-200 ${
                  isBookmarked
                    ? "bg-blue-50 border-blue-200 text-blue-600"
                    : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                <BookmarkPlus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Description */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Job Description
              </h2>
              <div
                className="text-gray-700 leading-relaxed prose max-w-none"
                dangerouslySetInnerHTML={{
                  __html: job.description || "No description provided.",
                }}
              />
            </div>

            {/* Skills Required */}
            {job.skills && job.skills.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Required Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Share this job */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Share this job
              </h3>
              <div className="flex gap-3">
                <button
                  onClick={() => handleShare("facebook")}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </button>
                <button
                  onClick={() => handleShare("twitter")}
                  className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                  Twitter
                </button>
                <button
                  onClick={() => handleShare("linkedin")}
                  className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </button>
              </div>
            </div>

            {/* Related Jobs */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Related Jobs
              </h2>
              {isLoadingRelated ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-start gap-3">
                        <Skeleton className="w-10 h-10 rounded-lg" />
                        <div className="flex-1">
                          <Skeleton className="h-4 w-3/4 mb-2" />
                          <Skeleton className="h-3 w-1/2 mb-2" />
                          <Skeleton className="h-3 w-1/4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : relatedJobs.length > 0 ? (
                <div className="space-y-4">
                  {relatedJobs.map((relatedJob) => (
                    <Link
                      key={relatedJob.id}
                      href={`/jobs/${relatedJob.id}`}
                      className="block border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100 flex-shrink-0">
                            {relatedJob.company?.logo ? (
                              <img
                                src={relatedJob.company.logo}
                                alt={`${relatedJob.company?.name || "Company"} logo`}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = "none";
                                  const parent = target.parentElement;
                                  if (parent) {
                                    parent.innerHTML = `<span class="text-gray-600 font-bold text-sm">${(relatedJob.company?.name || "J").charAt(0)}</span>`;
                                  }
                                }}
                              />
                            ) : (
                              <span className="text-gray-600 font-bold text-sm">
                                {(relatedJob.company?.name || "J").charAt(0)}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                              {relatedJob.title}
                            </h3>
                            <div className="flex items-center text-sm text-gray-600 mt-1 gap-4">
                              <span>
                                {relatedJob.company?.name || "Company"}
                              </span>
                              <span>{relatedJob.location || "Remote"}</span>
                              <span>{getTimeAgo(relatedJob.createdAt)}</span>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium border ${getTagColor(relatedJob.type || "Full Time")}`}
                              >
                                {relatedJob.type || "Full Time"}
                              </span>
                              {relatedJob.skills
                                ?.slice(0, 2)
                                .map((skill, index) => (
                                  <span
                                    key={index}
                                    className="px-2 py-1 rounded-full text-xs font-medium border bg-gray-100 text-gray-600 border-gray-200"
                                  >
                                    {skill}
                                  </span>
                                ))}
                            </div>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <div className="text-sm font-semibold text-gray-900">
                            {relatedJob.salary
                              ? `$${relatedJob.salary.toLocaleString()}`
                              : "Negotiable"}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">
                  No related jobs found.
                </p>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Job Overview */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Job Overview
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Date Posted:
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatDate(job.createdAt)}
                    </div>
                  </div>
                </div>
                {job.expiresAt && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        Expiration date:
                      </div>
                      <div className="text-sm text-gray-600">
                        {formatDate(job.expiresAt)}
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Location:
                    </div>
                    <div className="text-sm text-gray-600">
                      {job.location || "Remote"}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Job Type:
                    </div>
                    <div className="text-sm text-gray-600">
                      {job.type || "Full Time"}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Salary:
                    </div>
                    <div className="text-sm text-gray-600">
                      {job.salary
                        ? `$${job.salary.toLocaleString()}`
                        : "Negotiable"}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Company:
                    </div>
                    <div className="text-sm text-gray-600">
                      {job.company?.name || "Company"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Profile */}
            {job.company && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
                    {job.company.logo ? (
                      <img
                        src={job.company.logo}
                        alt={`${job.company.name} logo`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `<span class="text-gray-600 font-bold text-lg">${job.company.name.charAt(0)}</span>`;
                          }
                        }}
                      />
                    ) : (
                      <span className="text-gray-600 font-bold text-lg">
                        {job.company.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {job.company.name}
                    </h3>
                    <button className="text-blue-600 text-sm hover:underline">
                      View company profile
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  {job.company.description && (
                    <div>
                      <span className="text-gray-600">Description:</span>
                      <p className="text-gray-900 mt-1">
                        {job.company.description}
                      </p>
                    </div>
                  )}
                  {job.company.address && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Address:</span>
                      <span className="text-gray-900">
                        {job.company.address}
                      </span>
                    </div>
                  )}
                  {job.company.website && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Website:</span>
                      <a
                        href={job.company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Visit website
                      </a>
                    </div>
                  )}
                </div>

                {job.company.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    <span>{job.company.website}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Apply Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        {!isAuthenticated ? (
          <Link
            href="/auth/login"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 text-center block"
          >
            Login to Apply
          </Link>
        ) : user?.role !== "jobSeeker" ? (
          <button
            disabled
            className="w-full bg-gray-400 text-white py-3 rounded-lg font-semibold cursor-not-allowed"
          >
            Only Job Seekers Can Apply
          </button>
        ) : hasApplied ? (
          <button
            disabled
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold cursor-not-allowed"
          >
            ✓ Applied Successfully
          </button>
        ) : (
          <button
            onClick={() => setIsApplicationDialogOpen(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Apply for job
          </button>
        )}
      </div>

      {/* Application Dialog */}
      <JobApplicationDialog
        isOpen={isApplicationDialogOpen}
        onClose={() => setIsApplicationDialogOpen(false)}
        jobId={jobId}
        jobTitle={job.title}
        companyName={job.company?.name || "Company"}
      />
    </div>
  );
}
