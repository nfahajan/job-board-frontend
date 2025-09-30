"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Users, ArrowRight } from "lucide-react";
import { useGetCompaniesQuery } from "@/redux/features/companyApi";

export function FeaturedCompanies() {
  const { data, isLoading, isError } = useGetCompaniesQuery({
    page: 1,
    limit: 6,
  });
  const companies = data?.data || [];

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Companies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals working at top companies
          </p>
        </div>

        {isError ? (
          <div className="text-center text-red-600">
            Failed to load companies.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {(isLoading ? Array.from({ length: 6 }) : companies).map(
              (c: any, idx: number) => (
                <Link
                  key={c?.id || idx}
                  href={c?.id ? `/companies/${c.id}` : "#"}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                      {!isLoading && c?.logo ? (
                        <Image
                          src={c.logo}
                          alt={c.name}
                          width={48}
                          height={48}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <span className="text-gray-700 font-bold text-lg">
                          {!isLoading ? c?.name?.slice(0, 1).toUpperCase() : ""}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary truncate">
                        {!isLoading ? c?.name : ""}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {!isLoading ? c?.description || "" : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{!isLoading ? c?.address || "" : ""}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span>
                        {!isLoading ? `${c?.jobs?.length || 0} open jobs` : ""}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <span className="inline-flex items-center text-sm text-primary group-hover:text-primary/80">
                      View Company <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </Link>
              )
            )}
          </div>
        )}

        <div className="text-center">
          <Link
            href="/companies"
            className="btn-secondary px-8 py-3 text-lg inline-block"
          >
            View All Companies
          </Link>
        </div>
      </div>
    </section>
  );
}
