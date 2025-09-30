"use client";

import React, { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Search,
  MoreHorizontal,
  Trash2,
  Eye,
  Building2,
  MapPin,
  DollarSign,
  Calendar,
  Loader2,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetAllJobsAdminQuery,
  useUpdateJobAdminMutation,
  useDeleteJobAdminMutation,
} from "@/redux/features/stateApi";
import { Job, JobType } from "@/types";
import Link from "next/link";

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const {
    data: jobsData,
    isLoading,
    isError,
    error,
  } = useGetAllJobsAdminQuery({
    page: 1,
    limit: 100,
  });
  const [updateJob] = useUpdateJobAdminMutation();
  const [deleteJob] = useDeleteJobAdminMutation();

  const jobs = jobsData?.data?.data || [];

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && job.isActive) ||
        (statusFilter === "inactive" && !job.isActive);

      const matchesType = typeFilter === "all" || job.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [jobs, searchTerm, statusFilter, typeFilter]);

  const handleStatusChange = async (jobId: string, isActive: boolean) => {
    try {
      await updateJob({
        id: jobId,
        data: { isActive },
      }).unwrap();
      toast.success(
        `Job ${isActive ? "activated" : "deactivated"} successfully!`
      );
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update job status.");
    }
  };

  const handleDeleteJob = async () => {
    if (!selectedJob) return;

    try {
      await deleteJob(selectedJob.id).unwrap();
      toast.success("Job deleted successfully!");
      setDeleteDialogOpen(false);
      setSelectedJob(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete job.");
    }
  };

  const getJobTypeBadgeColor = (type: JobType) => {
    switch (type) {
      case JobType.FULL_TIME:
        return "bg-blue-100 text-blue-800 border-blue-200";
      case JobType.PART_TIME:
        return "bg-green-100 text-green-800 border-green-200";
      case JobType.CONTRACT:
        return "bg-purple-100 text-purple-800 border-purple-200";
      case JobType.INTERNSHIP:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case JobType.REMOTE:
        return "bg-teal-100 text-teal-800 border-teal-200";
      case JobType.TEMPORARY:
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getJobTypeDisplayName = (type: JobType) => {
    switch (type) {
      case JobType.FULL_TIME:
        return "Full Time";
      case JobType.PART_TIME:
        return "Part Time";
      case JobType.CONTRACT:
        return "Contract";
      case JobType.INTERNSHIP:
        return "Internship";
      case JobType.REMOTE:
        return "Remote";
      case JobType.TEMPORARY:
        return "Temporary";
      default:
        return type;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading jobs...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-2">Failed to load jobs</p>
        <p className="text-sm text-gray-600">
          {(error as any)?.data?.message || "Please try again later"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Job Management
          </h1>
          <p className="text-gray-600 mt-1">Manage all jobs in the system</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Briefcase className="h-4 w-4" />
          <span>{jobs.length} total jobs</span>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
          <CardDescription>
            Find and filter jobs by title, location, company, or status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by title, location, company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value={JobType.FULL_TIME}>Full Time</SelectItem>
                <SelectItem value={JobType.PART_TIME}>Part Time</SelectItem>
                <SelectItem value={JobType.CONTRACT}>Contract</SelectItem>
                <SelectItem value={JobType.INTERNSHIP}>Internship</SelectItem>
                <SelectItem value={JobType.REMOTE}>Remote</SelectItem>
                <SelectItem value={JobType.TEMPORARY}>Temporary</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Jobs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Jobs ({filteredJobs.length})</CardTitle>
          <CardDescription>
            Manage job postings and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Details</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Salary</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Posted</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8">
                      <div className="text-gray-500">
                        {searchTerm ||
                        statusFilter !== "all" ||
                        typeFilter !== "all"
                          ? "No jobs found matching your criteria"
                          : "No jobs found"}
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredJobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium text-gray-900 line-clamp-1">
                            {job.title}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {job.company?.logo ? (
                            <img
                              src={job.company.logo}
                              alt={`${job.company.name} logo`}
                              className="h-8 w-8 rounded-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                                const fallback =
                                  target.nextElementSibling as HTMLElement;
                                if (fallback) fallback.style.display = "flex";
                              }}
                            />
                          ) : null}
                          <div
                            className={`h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ${
                              job.company?.logo ? "hidden" : "flex"
                            }`}
                          >
                            <span className="text-xs font-medium text-blue-600">
                              {job.company?.name?.charAt(0)?.toUpperCase() ||
                                "?"}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {job.company?.name || "Unknown Company"}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          {job.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        {job.salary ? (
                          <div className="flex items-center text-sm text-gray-600">
                            <DollarSign className="h-4 w-4 mr-1" />
                            {job.salary.toLocaleString()}
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">
                            Not specified
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={getJobTypeBadgeColor(
                            job.type || JobType.FULL_TIME
                          )}
                        >
                          {getJobTypeDisplayName(job.type || JobType.FULL_TIME)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select
                          value={job.isActive ? "active" : "inactive"}
                          onValueChange={(value) =>
                            handleStatusChange(job.id, value === "active")
                          }
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue>
                              <Badge
                                className={
                                  job.isActive
                                    ? "bg-green-100 text-green-800 border-green-200"
                                    : "bg-red-100 text-red-800 border-red-200"
                                }
                              >
                                {job.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-2" />
                          {new Date(job.createdAt).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/jobs/${job.id}`}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Job
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedJob(job);
                                setDeleteDialogOpen(true);
                              }}
                              className="text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Job
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Job</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the job{" "}
              <strong>"{selectedJob?.title}"</strong>? This action cannot be
              undone and will permanently remove the job and all associated
              applications.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteJob}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Job
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Jobs;
