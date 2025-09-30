"use client";

import Link from "next/link";
import { MapPin, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { useGetCompaniesQuery } from "@/redux/features/companyApi";

interface CompaniesGridProps {
  search?: string;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export function CompaniesGrid({
  search,
  page,
  limit,
  onPageChange,
}: CompaniesGridProps) {
  const { data, isLoading, isError } = useGetCompaniesQuery({
    search,
    page,
    limit,
  });
  const companies = data?.data || [];
  const meta = data?.meta || { page: 1, limit, total: 0 };
  const totalPages = Math.max(
    1,
    Math.ceil((meta.total || 0) / (meta.limit || limit))
  );

  const handlePageChange = (p: number) => {
    if (p >= 1 && p <= totalPages) onPageChange(p);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          {meta.total || 0} companies
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Page {meta.page} of {totalPages}
        </p>
      </div>

      {isError ? (
        <div className="text-center py-10 text-red-600">
          Failed to load companies.
        </div>
      ) : isLoading ? (
        <div className="text-center py-10 text-gray-600">
          Loading companies...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company: any) => (
            <Link
              key={company.id}
              href={`/companies/${company.id}`}
              className="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div
                    className={`w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden`}
                  >
                    {company.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-700 font-bold text-2xl">
                        {company.name?.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                  {company.name}
                </h3>
                {company.address && (
                  <div className="flex items-center justify-center text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {company.address}
                  </div>
                )}
                <div className="flex items-center justify-center text-sm text-gray-600 mb-4">
                  <Briefcase className="w-4 h-4 mr-1" />
                  {company?.jobs?.length ?? 0} open jobs
                </div>
                <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                  View Jobs
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}

      {meta.total > meta.limit && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => handlePageChange(p)}
              className={`w-10 h-10 rounded-full font-medium transition-colors duration-200 ${
                p === page
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      )}
    </div>
  );
}
