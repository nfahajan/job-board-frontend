"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import ReactQuillEditor from "../../../job-post/components/ReactQuillEditor";
import DatePicker from "../../../job-post/components/DatePicker";
import SkillsManager from "../../../job-post/components/SkillsManager";
import {
  useGetJobByIdQuery,
  useUpdateJobMutation,
  useGetMyJobsQuery,
} from "@/redux/features/jobApi";
import { JobType } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Building,
  FileText,
  Plus,
  Save,
  Eye,
  AlertCircle,
  CheckCircle,
  Loader2,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

// Enhanced validation schema
const jobEditSchema = z.object({
  title: z
    .string()
    .min(3, "Job title must be at least 3 characters")
    .max(100, "Job title must be less than 100 characters")
    .regex(
      /^[a-zA-Z0-9\s\-\.\,\&\(\)]+$/,
      "Job title contains invalid characters"
    ),
  description: z
    .string()
    .min(50, "Job description must be at least 50 characters")
    .max(5000, "Job description must be less than 5000 characters"),
  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(100, "Location must be less than 100 characters"),
  salary: z
    .number()
    .int()
    .positive("Salary must be a positive number")
    .max(10000000, "Salary is too high")
    .optional(),
  type: z.enum(
    ["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "TEMPORARY", "REMOTE"],
    {
      required_error: "Please select a job type",
    }
  ),
  expiresAt: z.date().optional(),
  isActive: z.boolean(),
});

type JobEditFormData = z.infer<typeof jobEditSchema>;

interface JobEditFormProps {
  jobId: string;
}

const JobEditForm = ({ jobId }: JobEditFormProps) => {
  const { user, isAuthenticated, isLoading: isLoadingAuth } = useAuth();
  const router = useRouter();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // RTK Query hooks
  const {
    data: jobData,
    isLoading: isLoadingJob,
    error: jobError,
  } = useGetJobByIdQuery(jobId);
  const [updateJob, { isLoading: isSubmitting }] = useUpdateJobMutation();

  // Get refetch function for my jobs to ensure table updates
  const { refetch: refetchMyJobs } = useGetMyJobsQuery({
    searchTerm: "",
    isActive: undefined,
    type: "",
    page: 1,
    limit: 10,
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm<JobEditFormData>({
    resolver: zodResolver(jobEditSchema),
    mode: "onChange",
  });

  const watchedValues = watch();

  // Load job data when available
  useEffect(() => {
    if (jobData?.data) {
      const job = jobData.data;

      reset({
        title: job.title,
        description: job.description,
        location: job.location,
        salary: job.salary || undefined,
        type: job.type as JobType,
        expiresAt: job.expiresAt ? new Date(job.expiresAt) : undefined,
        isActive: job.isActive ?? true,
      });

      // Set skills
      if (job.skills && Array.isArray(job.skills)) {
        setSelectedSkills(job.skills);
      } else {
        setSelectedSkills([]);
      }
    }
  }, [jobData, reset]);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "employer") {
      router.push("/auth/login");
      return;
    }
  }, [isAuthenticated, user, router]);

  const onSubmit = async (data: JobEditFormData) => {
    setError("");
    setSuccess("");

    try {
      const jobUpdateData = {
        title: data.title.trim(),
        description: data.description.trim(),
        location: data.location.trim(),
        salary: data.salary,
        type: data.type as JobType,
        expiresAt: data.expiresAt ? data.expiresAt.toISOString() : undefined,
        isActive: data.isActive,
        // Note: Skills update would need a separate endpoint
        // For now, we'll keep the existing skills
      };

      await updateJob({
        id: jobId,
        data: jobUpdateData,
      }).unwrap();

      // Refetch the jobs list to ensure table updates immediately
      refetchMyJobs();

      setSuccess("Job updated successfully! Redirecting to manage jobs...");
      setTimeout(() => {
        router.push("/employer/manage-job");
      }, 2000);
    } catch (error: any) {
      console.error("Error updating job:", error);

      if (error?.data?.message) {
        setError(error.data.message);
      } else if (error?.status === 400) {
        setError("Invalid job data provided. Please check your inputs.");
      } else if (error?.status === 403) {
        setError("You don't have permission to update this job");
      } else if (error?.status >= 500) {
        setError("Server error. Please try again later.");
      } else {
        setError("Failed to update job. Please try again.");
      }
    }
  };

  if (isLoadingAuth || isLoadingJob) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">
            {isLoadingAuth
              ? "Loading user authentication..."
              : "Loading job data..."}
          </p>
        </div>
      </div>
    );
  }

  if (jobError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Job Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The job you're trying to edit doesn't exist or you don't have
            permission to edit it.
          </p>
          <Button onClick={() => router.push("/employer/manage-job")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Manage Jobs
          </Button>
        </div>
      </div>
    );
  }

  const job = jobData?.data;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/employer/manage-job")}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Edit Job</h1>
                <p className="text-gray-600 mt-1">
                  Update your job posting: {job?.title}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={job?.isActive ? "default" : "secondary"}>
                {job?.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              {success}
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Briefcase className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
              <CardDescription>
                Update the essential details about your job opening
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Senior Frontend Developer"
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., San Francisco, CA or Remote"
                    {...register("location")}
                  />
                  {errors.location && (
                    <p className="text-sm text-red-600">
                      {errors.location.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Job Type *</Label>
                  <Select
                    onValueChange={(value) => setValue("type", value as any)}
                    defaultValue={job?.type}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FULL_TIME">Full Time</SelectItem>
                      <SelectItem value="PART_TIME">Part Time</SelectItem>
                      <SelectItem value="CONTRACT">Contract</SelectItem>
                      <SelectItem value="INTERNSHIP">Internship</SelectItem>
                      <SelectItem value="TEMPORARY">Temporary</SelectItem>
                      <SelectItem value="REMOTE">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.type && (
                    <p className="text-sm text-red-600">
                      {errors.type.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="salary">Salary (Optional)</Label>
                  <Input
                    id="salary"
                    type="number"
                    placeholder="e.g., 75000"
                    {...register("salary", { valueAsNumber: true })}
                  />
                  {errors.salary && (
                    <p className="text-sm text-red-600">
                      {errors.salary.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <DatePicker
                    value={watchedValues.expiresAt}
                    onChange={(date) => setValue("expiresAt", date)}
                    placeholder="Select expiration date"
                    label="Expiration Date (Optional)"
                    error={errors.expiresAt?.message}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="isActive"
                    checked={watchedValues.isActive}
                    onCheckedChange={(checked) => setValue("isActive", checked)}
                  />
                  <Label htmlFor="isActive">
                    Job is active (accepting applications)
                  </Label>
                </div>
                {errors.isActive && (
                  <p className="text-sm text-red-600">
                    {errors.isActive.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Job Description */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Job Description
              </CardTitle>
              <CardDescription>
                Update the role description, responsibilities, and requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ReactQuillEditor
                value={watchedValues.description || ""}
                onChange={(value) => setValue("description", value)}
                placeholder="Write a detailed job description including responsibilities, requirements, and benefits..."
                error={errors.description?.message}
                label="Description *"
              />
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Required Skills
              </CardTitle>
              <CardDescription>
                Update the skills required for this position (max 10)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SkillsManager
                selectedSkills={selectedSkills}
                onSkillsChange={setSelectedSkills}
                maxSkills={10}
              />
            </CardContent>
          </Card>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/employer/manage-job")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Update Job
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobEditForm;
