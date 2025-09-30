"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useGetMyJobsQuery } from "@/redux/features/jobApi";
import { Job } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  AlertCircle,
  CheckCircle,
  Loader2,
  BarChart3,
  Users,
  FileText,
  TrendingUp,
  Calendar,
} from "lucide-react";
import JobsTable from "./JobsTable";
import { toast } from "sonner";
export default function ManageJob() {
  const { user, isAuthenticated, isLoading: isLoadingAuth } = useAuth();
  const router = useRouter();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showJobDetails, setShowJobDetails] = useState(false);
  const [filters, setFilters] = useState({
    searchTerm: "",
    isActive: undefined as boolean | undefined,
    type: "",
    page: 1,
    limit: 10,
  });

  const {
    data: jobsData,
    isLoading,
    error,
    refetch,
  } = useGetMyJobsQuery(filters);
  useEffect(() => {
    if (!isAuthenticated || user?.role !== "employer") {
      router.push("/auth/login");
      return;
    }
  }, [isAuthenticated, user, router]);

  const handleViewJob = (job: Job) => {
    setSelectedJob(job);
    setShowJobDetails(true);
  };

  const handleEditJob = (job: Job) => {
    router.push(`/employer/manage-job/${job.id}`);
  };

  const handleCreateJob = () => {
    router.push("/employer/job-post");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manage Jobs</h1>
              <p className="text-gray-600 mt-1">
                View, edit, and manage all your job postings
              </p>
            </div>
            <Button onClick={handleCreateJob} className="flex items-center">
              <Plus className="h-4 w-4 mr-2" />
              Post New Job
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load jobs. Please try again.
            </AlertDescription>
          </Alert>
        )}

        {/* Jobs Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2" />
              Your Job Postings
            </CardTitle>
            <CardDescription>
              Manage and monitor all your job postings from one place
            </CardDescription>
          </CardHeader>
          <CardContent>
            <JobsTable
              data={
                jobsData?.data || {
                  data: [],
                  meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
                }
              }
              onViewJob={handleViewJob}
              onEditJob={handleEditJob}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Job Details Dialog */}
        <Dialog open={showJobDetails} onOpenChange={setShowJobDetails}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Job Details</DialogTitle>
              <DialogDescription>
                Complete information about this job posting
              </DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {selectedJob.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-1" />
                      {selectedJob.company?.name}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(selectedJob.createdAt).toLocaleDateString()}
                    </span>
                    <Badge
                      variant={selectedJob.isActive ? "default" : "secondary"}
                    >
                      {selectedJob.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <div className="prose max-w-none">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: selectedJob.description,
                      }}
                    />
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Location:</span>{" "}
                        {selectedJob.location}
                      </div>
                      <div>
                        <span className="font-medium">Type:</span>{" "}
                        {selectedJob.type?.replace("_", " ")}
                      </div>
                      <div>
                        <span className="font-medium">Salary:</span>{" "}
                        {selectedJob.salary
                          ? `$${selectedJob.salary.toLocaleString()}`
                          : "Not specified"}
                      </div>
                      <div>
                        <span className="font-medium">Applications:</span>{" "}
                        {selectedJob.applications?.length || 0}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
