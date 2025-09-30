"use client";
import { MapPin, DollarSign } from "lucide-react";
import Link from "next/link";
import { useGetJobsQuery } from "@/redux/features/jobApi";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

// Example company logo SVGs/colors for demo purposes
const companyAvatars = [
  {
    bg: "bg-blue-100 text-blue-700",
    text: "S",
    img: null,
  },
  {
    bg: "bg-indigo-100 text-indigo-700",
    text: "C",
    img: null,
  },
  {
    bg: "bg-pink-100 text-pink-700",
    text: "in",
    img: null,
  },
  {
    bg: "bg-green-100 text-green-700",
    text: "up",
    img: null,
  },
  {
    bg: "bg-neutral-200 text-neutral-700",
    text: "M",
    img: null,
  },
  {
    bg: "bg-rose-100 text-rose-700",
    text: "tb",
    img: null,
  },
];

export function FeaturedJobs() {
  // Fetch first 6 active jobs (page 1)
  const { data, isLoading, isError } = useGetJobsQuery({ page: 1, limit: 6 });
  const featuredJobs = (data?.data?.data || []).slice(0, 6);

  // Tag color mapping
  const tagStyles: Record<string, string> = {
    Freelance: "bg-blue-50 text-blue-600 border border-blue-100",
    Urgent: "bg-yellow-50 text-yellow-600 border border-yellow-100",
    "Full Time": "bg-blue-50 text-blue-600 border border-blue-100",
    "Part Time": "bg-indigo-50 text-indigo-600 border border-indigo-100",
    Temporary: "bg-green-50 text-green-600 border border-green-100",
    Private: "bg-green-50 text-green-600 border border-green-100",
  };

  return (
    <section className="py-16 bg-gray-50 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Jobs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover exciting opportunities from top companies
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {isLoading &&
            Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-100 rounded-xl shadow-sm p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Skeleton className="w-9 h-9 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-40 mb-2" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-4 w-56 mb-3" />
                <Skeleton className="h-3 w-24" />
              </div>
            ))}

          {!isLoading && isError && (
            <div className="col-span-full text-center text-sm text-red-600">
              Failed to load jobs.
            </div>
          )}

          {!isLoading &&
            !isError &&
            featuredJobs.map((job: any, i: number) => {
              const avatar = companyAvatars[i % companyAvatars.length];
              return (
                <Link
                  href={`/jobs/${job.id}`}
                  key={job.id}
                  className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow group p-5 relative"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-gray-100">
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
                              parent.innerHTML = `<span class="text-gray-600 font-bold text-sm">${(job.company?.name || "J").charAt(0)}</span>`;
                            }
                          }}
                        />
                      ) : (
                        <span
                          className={`font-bold text-sm ${avatar.bg.replace("bg-", "text-")}`}
                        >
                          {avatar.text}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {job.title}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground mt-0.5">
                        <span>
                          {job.company?.name || job.companyName || "Company"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center gap-2 mb-4">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MapPin size={14} className="mr-1.5" />
                      <span>{job.location || job.address || "Remote"}</span>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <DollarSign size={14} className="mr-1.5" />
                      <span>{job.salary ? job.salary : "Negotiable"}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {(job.tags || job.skills || [])
                      .slice(0, 3)
                      .map((tag: string) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium ${tagStyles[tag] || "bg-gray-100 text-gray-600"}`}
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </Link>
              );
            })}
        </div>
        <div className="text-center">
          <Link href="/jobs">
            <Button variant="outline" className="px-8 py-6 text-base">
              View All Jobs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
