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
import { Textarea } from "@/components/ui/textarea";
import ReactQuillEditor from "./ReactQuillEditor";
import DatePicker from "./DatePicker";
import SkillsManager from "./SkillsManager";
import { useCreateJobMutation } from "@/redux/features/jobApi";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Building,
  FileText,
  Plus,
  X,
  Save,
  Eye,
  AlertCircle,
  CheckCircle,
  Loader2,
  Calendar,
} from "lucide-react";

// Enhanced validation schema
const jobPostSchema = z.object({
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
    ["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "TEMPORARY"],
    {
      required_error: "Please select a job type",
    }
  ),
  expiresAt: z.date().optional(),
});

type JobPostFormData = z.infer<typeof jobPostSchema>;

interface Company {
  id: string;
  name: string;
  description?: string;
  website?: string;
  address?: string;
  logo?: string;
}

interface Skill {
  id: string;
  name: string;
}

const POPULAR_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "C#",
  "PHP",
  "Ruby",
  "Go",
  "Rust",
  "Swift",
  "Kotlin",
  "Angular",
  "Vue.js",
  "Next.js",
  "Express.js",
  "Django",
  "Flask",
  "Spring Boot",
  "Laravel",
  "Symfony",
  "ASP.NET",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "AWS",
  "Docker",
  "Kubernetes",
  "Git",
  "CI/CD",
  "Agile",
  "Scrum",
  "Machine Learning",
  "Data Science",
  "DevOps",
];

const JobPost = () => {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // RTK Query hooks
  const [createJob, { isLoading: isSubmitting, error: createJobError }] =
    useCreateJobMutation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<JobPostFormData>({
    resolver: zodResolver(jobPostSchema),
    mode: "onChange",
  });

  const watchedValues = watch();

  // Extract company data from user
  const company =
    user && "companies" in user ? (user as any).companies?.[0]?.company : null;

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "employer") {
      router.push("/auth/login");
      return;
    }

    // Check if user has a company
    if (user && user.role === "employer" && !company) {
      setError("Please set up your company profile first before posting jobs.");
      setTimeout(() => router.push("/employer/company"), 3000);
    }
  }, [isAuthenticated, user, router, company]);

  const onSubmit = async (data: JobPostFormData) => {
    if (!company) {
      setError("Company information is required to post jobs");
      return;
    }

    setError("");
    setSuccess("");

    try {
      const jobData = {
        title: data.title.trim(),
        description: data.description.trim(),
        location: data.location.trim(),
        salary: data.salary,
        type: data.type as JobType,
        companyId: company.id,
        expiresAt: data.expiresAt ? data.expiresAt.toISOString() : undefined,
        skills: selectedSkills,
      };

      await createJob(jobData).unwrap();

      setSuccess("Job posted successfully! Redirecting to dashboard...");
      setTimeout(() => {
        router.push("/employer/dashboard");
      }, 2000);
    } catch (error: any) {
      console.error("Error creating job:", error);

      // Handle RTK Query error
      if (error?.data?.message) {
        setError(error.data.message);
      } else if (error?.status === 400) {
        setError("Invalid job data provided. Please check your inputs.");
      } else if (error?.status === 403) {
        setError("You don't have permission to post jobs for this company");
      } else if (error?.status >= 500) {
        setError("Server error. Please try again later.");
      } else {
        setError("Failed to create job posting. Please try again.");
      }
    }
  };

  const onSaveDraft = async () => {
    // TODO: Implement draft saving functionality
    console.log("Saving draft...");
  };

  // No need for loading state since we get company from user data

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Company Setup Required
          </h2>
          <p className="text-gray-600 mb-6">
            Please set up your company profile before posting jobs.
          </p>
          <Button asChild>
            <a href="/employer/company">Setup Company Profile</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Post a New Job
              </h1>
              <p className="text-gray-600 mt-1">
                Create a compelling job posting for {company.name}
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Dialog open={showPreview} onOpenChange={setShowPreview}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Job Posting Preview</DialogTitle>
                    <DialogDescription>
                      Review your job posting before publishing
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {watchedValues.title || "Job Title"}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <Building className="h-4 w-4 mr-1" />
                        {company.name}
                        <span className="mx-2">•</span>
                        <MapPin className="h-4 w-4 mr-1" />
                        {watchedValues.location || "Location"}
                        {watchedValues.salary && (
                          <>
                            <span className="mx-2">•</span>
                            <DollarSign className="h-4 w-4 mr-1" />$
                            {watchedValues.salary.toLocaleString()}
                          </>
                        )}
                        {watchedValues.type && (
                          <>
                            <span className="mx-2">•</span>
                            <Briefcase className="h-4 w-4 mr-1" />
                            {watchedValues.type.replace("_", " ")}
                          </>
                        )}
                        {watchedValues.expiresAt && (
                          <>
                            <span className="mx-2">•</span>
                            <Calendar className="h-4 w-4 mr-1" />
                            Expires{" "}
                            {watchedValues.expiresAt.toLocaleDateString()}
                          </>
                        )}
                      </div>
                      <div className="prose max-w-none">
                        <div
                          dangerouslySetInnerHTML={{
                            __html:
                              watchedValues.description ||
                              "Job description will appear here...",
                          }}
                        />
                      </div>
                      {selectedSkills.length > 0 && (
                        <div className="mt-4">
                          <h4 className="font-medium text-gray-900 mb-2">
                            Required Skills:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedSkills.map((skill) => (
                              <Badge key={skill} variant="secondary">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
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
                Provide the essential details about your job opening
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Senior Frontend Developer"
                  {...register("title")}
                  className="md:h-12"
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
                    className="md:h-12"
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
                  >
                    <SelectTrigger className="md:h-12">
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FULL_TIME">Full Time</SelectItem>
                      <SelectItem value="PART_TIME">Part Time</SelectItem>
                      <SelectItem value="CONTRACT">Contract</SelectItem>
                      <SelectItem value="INTERNSHIP">Internship</SelectItem>
                      <SelectItem value="REMOTE">Remote</SelectItem>
                      <SelectItem value="TEMPORARY">Temporary</SelectItem>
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
                    className="md:h-12"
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
                    className="md:h-12"
                  />
                </div>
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
                Describe the role, responsibilities, and requirements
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
                Add skills that are required for this position (max 10)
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
              onClick={() => router.push("/employer/dashboard")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Posting...
                </>
              ) : (
                "Post Job"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobPost;
