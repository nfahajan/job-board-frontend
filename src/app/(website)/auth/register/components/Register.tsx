"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  Building,
  Globe,
  MapPin,
  FileText,
  Upload,
  AlertCircle,
  Briefcase,
  CheckCircle,
  X,
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useSearchParams } from "next/navigation";

// Enhanced validation schemas with production-level validation
const jobSeekerSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address")
      .max(255, "Email is too long"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(100, "Password is too long")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string(),
    firstName: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name is too long")
      .regex(
        /^[a-zA-Z\s'-]+$/,
        "First name can only contain letters, spaces, hyphens, and apostrophes"
      ),
    lastName: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name is too long")
      .regex(
        /^[a-zA-Z\s'-]+$/,
        "Last name can only contain letters, spaces, hyphens, and apostrophes"
      ),
    phone: z
      .string()
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number is too long")
      .regex(/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"),
    bio: z
      .string()
      .min(10, "Bio must be at least 10 characters")
      .max(500, "Bio must be less than 500 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Employer Schema
const employerSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address")
      .max(255, "Email is too long"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(100, "Password is too long")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string(),
    firstName: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name is too long")
      .regex(
        /^[a-zA-Z\s'-]+$/,
        "First name can only contain letters, spaces, hyphens, and apostrophes"
      ),
    lastName: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name is too long")
      .regex(
        /^[a-zA-Z\s'-]+$/,
        "Last name can only contain letters, spaces, hyphens, and apostrophes"
      ),
    companyName: z
      .string()
      .min(2, "Company name must be at least 2 characters")
      .max(100, "Company name is too long")
      .regex(
        /^[a-zA-Z0-9\s\-\.\,\&]+$/,
        "Company name contains invalid characters"
      ),
    website: z
      .string()
      .optional()
      .refine(
        (val) => {
          if (!val || val === "") return true;
          try {
            new URL(val);
            return true;
          } catch {
            return false;
          }
        },
        {
          message:
            "Please enter a valid website URL (e.g., https://example.com)",
        }
      ),
    address: z
      .string()
      .min(10, "Address must be at least 10 characters")
      .max(200, "Address is too long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type JobSeekerFormData = z.infer<typeof jobSeekerSchema>;
type EmployerFormData = z.infer<typeof employerSchema>;

export default function Register() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role");
  const [activeTab, setActiveTab] = useState(role || "jobseeker");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { login, isLoading } = useAuth();

  // Job Seeker Form
  const jobSeekerForm = useForm<JobSeekerFormData>({
    resolver: zodResolver(jobSeekerSchema),
  });

  // Employer Form
  const employerForm = useForm<EmployerFormData>({
    resolver: zodResolver(employerSchema),
  });

  // Enhanced file validation constants
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ACCEPTED_RESUME_TYPES = {
    "application/pdf": [".pdf"],
    "application/msword": [".doc"],
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
      ".docx",
    ],
  };
  const ACCEPTED_IMAGE_TYPES = {
    "image/png": [".png"],
    "image/jpeg": [".jpg", ".jpeg"],
    "image/gif": [".gif"],
  };

  // Resume Dropzone with enhanced validation
  const resumeDropzone = useDropzone({
    accept: ACCEPTED_RESUME_TYPES,
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE,
    onDrop: (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors[0]?.code === "file-too-large") {
          setError("Resume file is too large. Maximum size is 5MB.");
        } else if (rejection.errors[0]?.code === "file-invalid-type") {
          setError(
            "Invalid file type. Please upload a PDF, DOC, or DOCX file."
          );
        } else {
          setError("Failed to upload resume. Please try again.");
        }
        return;
      }
      setResumeFile(acceptedFiles[0]);
      setError(""); // Clear any previous errors
    },
    onDropRejected: (rejectedFiles) => {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === "file-too-large") {
        setError("Resume file is too large. Maximum size is 5MB.");
      } else if (rejection.errors[0]?.code === "file-invalid-type") {
        setError("Invalid file type. Please upload a PDF, DOC, or DOCX file.");
      }
    },
  });

  // Logo Dropzone with enhanced validation
  const logoDropzone = useDropzone({
    accept: ACCEPTED_IMAGE_TYPES,
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE,
    onDrop: (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors[0]?.code === "file-too-large") {
          setError("Logo file is too large. Maximum size is 5MB.");
        } else if (rejection.errors[0]?.code === "file-invalid-type") {
          setError(
            "Invalid file type. Please upload a PNG, JPG, JPEG, or GIF file."
          );
        } else {
          setError("Failed to upload logo. Please try again.");
        }
        return;
      }
      setLogoFile(acceptedFiles[0]);
      setError(""); // Clear any previous errors
    },
    onDropRejected: (rejectedFiles) => {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === "file-too-large") {
        setError("Logo file is too large. Maximum size is 5MB.");
      } else if (rejection.errors[0]?.code === "file-invalid-type") {
        setError(
          "Invalid file type. Please upload a PNG, JPG, JPEG, or GIF file."
        );
      }
    },
  });

  // Input sanitization helper
  const sanitizeInput = (input: string): string => {
    return input
      .trim()
      .replace(/[<>]/g, "") // Remove potential HTML tags
      .replace(/javascript:/gi, "") // Remove javascript: protocol
      .replace(/on\w+\s*=/gi, ""); // Remove event handlers
  };

  const onSubmitJobSeeker = async (data: JobSeekerFormData) => {
    setError("");
    setSuccess("");
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      // Sanitize inputs
      const sanitizedData = {
        ...data,
        email: sanitizeInput(data.email).toLowerCase(),
        firstName: sanitizeInput(data.firstName),
        lastName: sanitizeInput(data.lastName),
        phone: sanitizeInput(data.phone),
        bio: sanitizeInput(data.bio),
      };

      // Create FormData for file upload
      const formData = new FormData();

      // Add all form fields
      formData.append("email", sanitizedData.email);
      formData.append("password", sanitizedData.password);
      formData.append("role", "jobSeeker");
      formData.append("firstName", sanitizedData.firstName);
      formData.append("lastName", sanitizedData.lastName);
      formData.append("phone", sanitizedData.phone);
      formData.append("bio", sanitizedData.bio);

      // Add resume file if provided
      if (resumeFile) {
        setUploadProgress(25);
        formData.append("resume", resumeFile, resumeFile.name);
        setUploadProgress(50);
      }

      // Register user with FormData
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "X-Requested-With": "XMLHttpRequest", // CSRF protection
            // Don't set Content-Type, let browser set it with boundary
          },
          body: formData,
        }
      );

      setUploadProgress(75);

      const result = await response.json();

      if (!response.ok) {
        // Handle specific error cases
        if (response.status === 409) {
          throw new Error(
            "An account with this email already exists. Please use a different email or try logging in."
          );
        } else if (response.status === 400) {
          throw new Error(
            result.message || "Invalid data provided. Please check your inputs."
          );
        } else if (response.status >= 500) {
          throw new Error("Server error. Please try again later.");
        } else {
          throw new Error(
            result.message || "Registration failed. Please try again."
          );
        }
      }

      setUploadProgress(100);
      setSuccess("Account created successfully! Logging you in...");

      // Auto-login after successful registration
      const loginResult = await login(
        sanitizedData.email,
        sanitizedData.password
      );

      if (!loginResult.success) {
        setSuccess(
          "Account created successfully! Please log in with your credentials."
        );
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      setError(error.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  const onSubmitEmployer = async (data: EmployerFormData) => {
    setError("");
    setSuccess("");
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      // Sanitize inputs
      const sanitizedData = {
        ...data,
        email: sanitizeInput(data.email).toLowerCase(),
        firstName: sanitizeInput(data.firstName),
        lastName: sanitizeInput(data.lastName),
        companyName: sanitizeInput(data.companyName),
        website: data.website ? sanitizeInput(data.website) : "",
        address: sanitizeInput(data.address),
      };

      // Create FormData for file upload
      const formData = new FormData();

      // Add all form fields
      formData.append("email", sanitizedData.email);
      formData.append("password", sanitizedData.password);
      formData.append("role", "employer");
      formData.append("firstName", sanitizedData.firstName);
      formData.append("lastName", sanitizedData.lastName);
      formData.append("companyName", sanitizedData.companyName);
      formData.append("website", sanitizedData.website);
      formData.append("address", sanitizedData.address);

      // Add logo file if provided
      if (logoFile) {
        setUploadProgress(25);
        formData.append("logo", logoFile, logoFile.name);
        setUploadProgress(50);
      }

      // Register user with FormData
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "X-Requested-With": "XMLHttpRequest", // CSRF protection
            // Don't set Content-Type, let browser set it with boundary
          },
          body: formData,
        }
      );

      setUploadProgress(75);

      const result = await response.json();

      if (!response.ok) {
        // Handle specific error cases
        if (response.status === 409) {
          throw new Error(
            "An account with this email already exists. Please use a different email or try logging in."
          );
        } else if (response.status === 400) {
          throw new Error(
            result.message || "Invalid data provided. Please check your inputs."
          );
        } else if (response.status >= 500) {
          throw new Error("Server error. Please try again later.");
        } else {
          throw new Error(
            result.message || "Registration failed. Please try again."
          );
        }
      }

      setUploadProgress(100);
      setSuccess("Account created successfully! Logging you in...");

      // Auto-login after successful registration
      const loginResult = await login(
        sanitizedData.email,
        sanitizedData.password
      );

      if (!loginResult.success) {
        setSuccess(
          "Account created successfully! Please log in with your credentials."
        );
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      setError(error.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="min-h-screen py-16  flex items-center justify-center bg-blue-50/20 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            Join Workify
          </CardTitle>
          <CardDescription className="text-center">
            Create your account to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger
                value="jobseeker"
                className="flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                Job Seeker
              </TabsTrigger>
              <TabsTrigger value="employer" className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                Employer
              </TabsTrigger>
            </TabsList>

            {/* Job Seeker Registration Form */}
            <TabsContent value="jobseeker" className="space-y-4">
              <form
                onSubmit={jobSeekerForm.handleSubmit(onSubmitJobSeeker)}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="firstName"
                        placeholder="John"
                        className="pl-10"
                        {...jobSeekerForm.register("firstName")}
                      />
                    </div>
                    {jobSeekerForm.formState.errors.firstName && (
                      <p className="text-sm text-red-600">
                        {jobSeekerForm.formState.errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        className="pl-10"
                        {...jobSeekerForm.register("lastName")}
                      />
                    </div>
                    {jobSeekerForm.formState.errors.lastName && (
                      <p className="text-sm text-red-600">
                        {jobSeekerForm.formState.errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="pl-10"
                      {...jobSeekerForm.register("email")}
                    />
                  </div>
                  {jobSeekerForm.formState.errors.email && (
                    <p className="text-sm text-red-600">
                      {jobSeekerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1234567890"
                      className="pl-10"
                      {...jobSeekerForm.register("phone")}
                    />
                  </div>
                  {jobSeekerForm.formState.errors.phone && (
                    <p className="text-sm text-red-600">
                      {jobSeekerForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    {...jobSeekerForm.register("bio")}
                  />
                  {jobSeekerForm.formState.errors.bio && (
                    <p className="text-sm text-red-600">
                      {jobSeekerForm.formState.errors.bio.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Resume (Optional)</Label>
                  <div
                    {...resumeDropzone.getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                      resumeDropzone.isDragActive
                        ? "border-blue-400 bg-blue-50"
                        : resumeFile
                          ? "border-green-400 bg-green-50"
                          : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <input {...resumeDropzone.getInputProps()} />
                    {resumeFile ? (
                      <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                    ) : (
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    )}
                    <p className="mt-2 text-sm text-gray-600">
                      {resumeFile
                        ? `✓ ${resumeFile.name}`
                        : "Drag & drop your resume here, or click to select"}
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF, DOC, DOCX (max 5MB)
                    </p>
                    {resumeFile && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setResumeFile(null);
                        }}
                        className="mt-2 text-red-500 hover:text-red-700 text-xs flex items-center gap-1 mx-auto"
                      >
                        <X className="h-3 w-3" />
                        Remove file
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="pl-10 pr-10"
                      {...jobSeekerForm.register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {jobSeekerForm.formState.errors.password && (
                    <p className="text-sm text-red-600">
                      {jobSeekerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="pl-10 pr-10"
                      {...jobSeekerForm.register("confirmPassword")}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {jobSeekerForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-red-600">
                      {jobSeekerForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {uploadProgress > 0
                        ? `Uploading... ${uploadProgress}%`
                        : "Creating Account..."}
                    </div>
                  ) : (
                    "Create Job Seeker Account"
                  )}
                </Button>
              </form>
            </TabsContent>

            {/* Employer Registration Form */}
            <TabsContent value="employer" className="space-y-4">
              <form
                onSubmit={employerForm.handleSubmit(onSubmitEmployer)}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="firstName"
                        placeholder="John"
                        className="pl-10"
                        {...employerForm.register("firstName")}
                      />
                    </div>
                    {employerForm.formState.errors.firstName && (
                      <p className="text-sm text-red-600">
                        {employerForm.formState.errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        className="pl-10"
                        {...employerForm.register("lastName")}
                      />
                    </div>
                    {employerForm.formState.errors.lastName && (
                      <p className="text-sm text-red-600">
                        {employerForm.formState.errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="companyName"
                      placeholder="Your Company Name"
                      className="pl-10"
                      {...employerForm.register("companyName")}
                    />
                  </div>
                  {employerForm.formState.errors.companyName && (
                    <p className="text-sm text-red-600">
                      {employerForm.formState.errors.companyName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="company@example.com"
                      className="pl-10"
                      {...employerForm.register("email")}
                    />
                  </div>
                  {employerForm.formState.errors.email && (
                    <p className="text-sm text-red-600">
                      {employerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website (Optional)</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://yourcompany.com"
                      className="pl-10"
                      {...employerForm.register("website")}
                    />
                  </div>
                  {employerForm.formState.errors.website && (
                    <p className="text-sm text-red-600">
                      {employerForm.formState.errors.website.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Company Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="address"
                      placeholder="123 Business St, City, State, ZIP"
                      className="pl-10"
                      {...employerForm.register("address")}
                    />
                  </div>
                  {employerForm.formState.errors.address && (
                    <p className="text-sm text-red-600">
                      {employerForm.formState.errors.address.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Company Logo (Optional)</Label>
                  <div
                    {...logoDropzone.getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                      logoDropzone.isDragActive
                        ? "border-blue-400 bg-blue-50"
                        : logoFile
                          ? "border-green-400 bg-green-50"
                          : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <input {...logoDropzone.getInputProps()} />
                    {logoFile ? (
                      <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                    ) : (
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    )}
                    <p className="mt-2 text-sm text-gray-600">
                      {logoFile
                        ? `✓ ${logoFile.name}`
                        : "Drag & drop your company logo here, or click to select"}
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG, JPG, JPEG, GIF (max 5MB)
                    </p>
                    {logoFile && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLogoFile(null);
                        }}
                        className="mt-2 text-red-500 hover:text-red-700 text-xs flex items-center gap-1 mx-auto"
                      >
                        <X className="h-3 w-3" />
                        Remove file
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="pl-10 pr-10"
                      {...employerForm.register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {employerForm.formState.errors.password && (
                    <p className="text-sm text-red-600">
                      {employerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="pl-10 pr-10"
                      {...employerForm.register("confirmPassword")}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {employerForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-red-600">
                      {employerForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {uploadProgress > 0
                        ? `Uploading... ${uploadProgress}%`
                        : "Creating Account..."}
                    </div>
                  ) : (
                    "Create Employer Account"
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="text-center text-sm mt-6">
            <span className="text-gray-600">Already have an account? </span>
            <Link
              href="/auth/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
