"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { MapPin, Globe, Briefcase } from "lucide-react";
import { useGetCompanyByIdQuery } from "@/redux/features/companyApi";
import Image from "next/image";

export default function CompanyDetails() {
  const params = useParams();
  const companyId = (params as any).id as string;
  const { data, isLoading, isError } = useGetCompanyByIdQuery(companyId);
  const company = data?.data as any;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading company...
      </div>
    );
  }

  if (isError || !company) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Failed to load company.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                {company.logo ? (
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-gray-700 font-bold text-3xl">
                    {company.name?.slice(0, 1).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {company.name}
                </h1>
                {company.description && (
                  <p className="text-gray-600 mt-1 line-clamp-1">
                    {company.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 lg:ml-auto">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                {company.address || "N/A"}
              </div>
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-700"
                >
                  <Globe className="w-4 h-4 mr-1" />
                  Visit Website
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Company Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Company */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                About {company.name}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {company.description || "No description provided."}
              </p>
            </div>

            {/* Open Jobs */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Open Positions
                </h2>
                <span className="text-sm text-gray-600">
                  {company.jobs?.length || 0} open jobs
                </span>
              </div>
              {company.jobs?.length ? (
                <div className="space-y-4">
                  {company.jobs.map((job: any) => (
                    <Link
                      key={job.id}
                      href={`/jobs/${job.id}`}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <Briefcase className="w-5 h-5 text-gray-600 mr-3" />
                        <div>
                          <div className="font-medium text-gray-900">
                            {job.title}
                          </div>
                          <div className="text-sm text-gray-600">
                            {job.location}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-blue-600">View</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No open positions right now.</p>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Company Info
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-4 h-4 mr-2" /> {company.address || "N/A"}
                </div>
                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-blue-600 hover:text-blue-700"
                  >
                    <Globe className="w-4 h-4 mr-2" /> {company.website}
                  </a>
                )}
              </div>

              <div className="mt-6">
                <Link
                  href={`/jobs?companyId=${company.id}`}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg text-center block transition-colors"
                >
                  View All Jobs ({company.jobs?.length || 0})
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
