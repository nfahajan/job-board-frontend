"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useGetMyApplicationsQuery } from "@/redux/features/applicationApi";
import { Loader2, ArrowRight, Download } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statusColor: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800 border-amber-200",
  REVIEWED: "bg-blue-100 text-blue-800 border-blue-200",
  INTERVIEWING: "bg-indigo-100 text-indigo-800 border-indigo-200",
  OFFERED: "bg-cyan-100 text-cyan-800 border-cyan-200",
  ACCEPTED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  HIRED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  REJECTED: "bg-rose-100 text-rose-800 border-rose-200",
};

const statusLabelMap: Record<string, string> = {
  PENDING: "PENDING",
  REVIEWED: "REVIEWED",
  INTERVIEWING: "INTERVIEWING",
  OFFERED: "OFFERED",
  REJECTED: "REJECTED",
  HIRED: "ACCEPTED", // display-friendly alias
  ACCEPTED: "ACCEPTED",
};

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

const Applications = () => {
  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(10);
  const [status, setStatus] = React.useState<string>("");

  const { data, isLoading, isFetching, isError } = useGetMyApplicationsQuery({
    page,
    limit,
    status: status || undefined,
  });

  const applications = data?.data || [];
  const meta = data?.meta || { page: 1, limit, total: 0 };
  const totalPages = Math.max(
    1,
    Math.ceil((meta.total || 0) / (meta.limit || limit))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            My Applications
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your job applications and their statuses
          </p>
        </div>

        <div className="flex gap-3">
          <Select
            value={status}
            onValueChange={(v) => {
              setPage(1);
              // Map UI alias ACCEPTED -> HIRED for backend
              const mapped = v === "ACCEPTED" ? "HIRED" : v;
              setStatus(mapped === "ALL" ? "" : mapped);
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="REVIEWED">Reviewed</SelectItem>
              <SelectItem value="ACCEPTED">Accepted</SelectItem>
              <SelectItem value="INTERVIEWING">Interviewing</SelectItem>
              <SelectItem value="OFFERED">Offered</SelectItem>
              <SelectItem value="HIRED">Hired</SelectItem>
              <SelectItem value="REJECTED">Rejected</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={String(limit)}
            onValueChange={(v) => {
              setPage(1);
              setLimit(Number(v));
            }}
          >
            <SelectTrigger className="w-28">
              <SelectValue placeholder="Per page" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5 / page</SelectItem>
              <SelectItem value="10">10 / page</SelectItem>
              <SelectItem value="20">20 / page</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-lg">
            Applications ({meta.total || 0})
          </CardTitle>
          {(isLoading || isFetching) && (
            <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
          )}
        </CardHeader>
        <CardContent>
          {isError ? (
            <div className="text-center py-10 text-red-600">
              Failed to load applications.
            </div>
          ) : isLoading ? (
            <div className="py-10 flex items-center justify-center text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin mr-2" /> Loading
              applications...
            </div>
          ) : applications.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-lg font-medium">No applications yet</p>
              <p className="text-sm text-muted-foreground">
                When you apply to jobs, they will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y">
              {applications.map((app) => (
                <li key={app.id} className="py-4 flex items-center gap-4">
                  {/* Company Logo */}
                  <div className="h-12 w-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center text-sm font-semibold">
                    {app.job?.company?.logo ? (
                      <Image
                        src={app.job.company.logo}
                        alt={app.job.company.name || "Company"}
                        width={48}
                        height={48}
                        className="object-cover h-full w-full"
                      />
                    ) : (
                      <span>
                        {app.job?.company?.name?.slice(0, 2)?.toUpperCase()}
                      </span>
                    )}
                  </div>

                  {/* Main */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/jobs/${app.job?.id}`}
                        className="font-medium hover:underline truncate"
                      >
                        {app.job?.title}
                      </Link>
                      <Badge
                        className={`border ${statusColor[app.status] || ""}`}
                      >
                        {statusLabelMap[app.status] || app.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1 truncate">
                      {app.job?.company?.name} • {app.job?.location} • Applied{" "}
                      {formatDate(app.appliedAt)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {app.resume?.fileUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={app.resume.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="h-4 w-4 mr-1" /> Resume
                        </a>
                      </Button>
                    )}
                    <Button size="sm" asChild>
                      <Link href={`/jobs/${app.job?.id}`}>
                        View Job <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {applications.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Page {meta.page} of {totalPages}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Applications;
