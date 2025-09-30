"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  useGetEmployerApplicationsQuery,
  useUpdateApplicationStatusMutation,
} from "@/redux/features/applicationApi";
import {
  Loader2,
  FileText,
  Mail,
  Download,
  Building2,
  MapPin,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import Link from "next/link";
import { ApplicationStatus } from "@/types";

const statusColor: Record<ApplicationStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  REVIEWED: "bg-blue-100 text-blue-800 border-blue-200",
  INTERVIEWING: "bg-purple-100 text-purple-800 border-purple-200",
  OFFERED: "bg-green-100 text-green-800 border-green-200",
  REJECTED: "bg-red-100 text-red-800 border-red-200",
  HIRED: "bg-teal-100 text-teal-800 border-teal-200",
};

const statusOptions = [
  { value: ApplicationStatus.PENDING, label: "Pending" },
  { value: ApplicationStatus.REVIEWED, label: "Reviewed" },
  { value: ApplicationStatus.INTERVIEWING, label: "Interviewing" },
  { value: ApplicationStatus.OFFERED, label: "Offered" },
  { value: ApplicationStatus.REJECTED, label: "Rejected" },
  { value: ApplicationStatus.HIRED, label: "Accepted" },
];

export default function Applications() {
  const {
    data: applicationsData,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetEmployerApplicationsQuery();

  const [updateApplicationStatus] = useUpdateApplicationStatusMutation();

  const applications = applicationsData?.data || [];

  const handleStatusChange = async (
    applicationId: string,
    newStatus: ApplicationStatus
  ) => {
    try {
      await updateApplicationStatus({
        applicationId,
        status: newStatus,
      }).unwrap();
      toast.success("Application status updated successfully!");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update status.");
    }
  };

  const getDisplayStatus = (status: ApplicationStatus) => {
    if (status === ApplicationStatus.HIRED) {
      return "ACCEPTED";
    }
    return status;
  };

  // Group applications by job
  const groupedApplications = applications.reduce((acc: any, app: any) => {
    const jobId = app.job?.id;
    if (!jobId) return acc;

    if (!acc[jobId]) {
      acc[jobId] = {
        job: app.job,
        applications: [],
      };
    }
    acc[jobId].applications.push(app);
    return acc;
  }, {});

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading applications...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-2">Failed to load applications</p>
        <p className="text-sm text-gray-600">
          {(error as any)?.data?.message || "Please try again later"}
        </p>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Applications Yet
        </h3>
        <p className="text-gray-600 mb-4">
          You haven't received any applications for your job postings.
        </p>
        <Button asChild>
          <Link href="/employer/jobs">View Your Jobs</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Job Applications
          </h1>
          <p className="text-gray-600 mt-1">
            Manage applications across all your job postings
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Users className="h-4 w-4" />
          <span>{applications.length} total applications</span>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedApplications).map(
          ([jobId, group]: [string, any]) => (
            <Card key={jobId} className="overflow-hidden">
              <CardHeader className="bg-gray-50 border-b">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {group.job?.title}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Building2 className="h-4 w-4 mr-1" />
                          {group.job?.company?.name}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {group.job?.location}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {group.applications.length} applications
                        </div>
                      </div>
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/jobs/${jobId}`}>View Job</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Applicant
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Resume
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Applied At
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {group.applications.map((app: any) => (
                        <tr key={app.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                {app.user?.profile?.profileImage ? (
                                  <img
                                    src={app.user.profile.profileImage}
                                    alt={`${app.user?.profile?.firstName || app.user?.email} profile`}
                                    className="h-10 w-10 rounded-full object-cover"
                                    onError={(e) => {
                                      const target =
                                        e.target as HTMLImageElement;
                                      target.style.display = "none";
                                      const fallback =
                                        target.nextElementSibling as HTMLElement;
                                      if (fallback)
                                        fallback.style.display = "flex";
                                    }}
                                  />
                                ) : null}
                                <div
                                  className={`h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center ${app.user?.profile?.profileImage ? "hidden" : "flex"}`}
                                >
                                  <span className="text-sm font-medium text-blue-600">
                                    {app.user?.profile?.firstName
                                      ?.charAt(0)
                                      ?.toUpperCase() ||
                                      app.user?.email?.charAt(0)?.toUpperCase()}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {app.user?.profile?.firstName || "-"}{" "}
                                  {app.user?.profile?.lastName || ""}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {app.user?.profile?.phone || "No phone"}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-sm text-gray-600">
                              <Mail className="h-4 w-4 mr-2" />
                              {app.user?.email}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {app.resume?.fileUrl ? (
                              <Button variant="outline" size="sm" asChild>
                                <a
                                  href={app.resume.fileUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center"
                                >
                                  <Download className="h-4 w-4 mr-1" />
                                  Download Resume
                                </a>
                              </Button>
                            ) : (
                              <span className="text-gray-400">No resume</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(app.appliedAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Select
                              value={app.status}
                              onValueChange={(value: ApplicationStatus) =>
                                handleStatusChange(app.id, value)
                              }
                              disabled={isFetching}
                            >
                              <SelectTrigger className="w-40">
                                <SelectValue>
                                  <Badge
                                    className={`border ${statusColor[app.status as ApplicationStatus] || ""}`}
                                  >
                                    {getDisplayStatus(
                                      app.status as ApplicationStatus
                                    )}
                                  </Badge>
                                </SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                {statusOptions.map((status) => (
                                  <SelectItem
                                    key={status.value}
                                    value={status.value}
                                  >
                                    {status.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
