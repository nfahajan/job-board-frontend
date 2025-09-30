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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Building2,
  Lock,
  Save,
  AlertCircle,
  CheckCircle,
  Loader2,
  Edit,
  Camera,
} from "lucide-react";
import { toast } from "sonner";
import { useGetMeQuery, useUpdateMeMutation } from "@/redux/features/userApi";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdateProfileWithFileMutation,
} from "@/redux/features/profileApi";
import { useChangePasswordMutation } from "@/redux/features/authApi";
import {
  useGetCompanyByIdQuery,
  useUpdateCompanyMutation,
  useUpdateCompanyWithFileMutation,
} from "@/redux/features/companyApi";
import { logout } from "@/utils/auth-services";
import { useDropzone } from "react-dropzone";

// Profile update schema
const profileUpdateSchema = z.object({
  email: z.string().email("Invalid email address"),
  profileImage: z.string().optional(),
});

// Combined profile data schema
const profileDataSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .optional(),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  bio: z.string().optional(),
  email: z.string().email("Invalid email address").optional(),
  profileImage: z.string().optional(),
});

// Company update schema
const companyUpdateSchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters"),
  description: z.string().optional(),
  website: z.string().url("Invalid website URL").optional().or(z.literal("")),
  address: z.string().min(5, "Address must be at least 5 characters"),
  logo: z.string().url("Invalid logo URL").optional().or(z.literal("")),
});

// Password change schema
const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain uppercase, lowercase, and number"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;
type ProfileData = z.infer<typeof profileDataSchema>;
type CompanyUpdateData = z.infer<typeof companyUpdateSchema>;
type PasswordChangeData = z.infer<typeof passwordChangeSchema>;

const Settings = () => {
  const { user, isAuthenticated, isLoading: isLoadingAuth } = useAuth();
  const router = useRouter();

  // State
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [companyError, setCompanyError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [companySuccess, setCompanySuccess] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [companyLogoFile, setCompanyLogoFile] = useState<File | null>(null);
  const [isUploadingProfileImage, setIsUploadingProfileImage] = useState(false);
  const [isUploadingCompanyLogo, setIsUploadingCompanyLogo] = useState(false);

  // API hooks
  const {
    data: userData,
    isLoading: isLoadingUser,
    error: userError,
    refetch: refetchUser,
  } = useGetMeQuery();

  // Get profile data
  const {
    data: profileData,
    isLoading: isLoadingProfileData,
    refetch: refetchProfile,
  } = useGetProfileQuery();

  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateMeMutation();
  const [updateProfileData, { isLoading: isUpdatingProfileData }] =
    useUpdateProfileMutation();
  const [updateProfileWithFile, { isLoading: isUpdatingProfileWithFile }] =
    useUpdateProfileWithFileMutation();
  const [changePassword, { isLoading: isChangingPassword }] =
    useChangePasswordMutation();

  // Get company data if user is employer
  const companyId = userData?.data?.companies?.[0]?.company?.id;
  const {
    data: companyData,
    isLoading: isLoadingCompanyData,
    error: companyApiError,
  } = useGetCompanyByIdQuery(companyId || "", {
    skip: !companyId,
  });

  const [updateCompany, { isLoading: isUpdatingCompany }] =
    useUpdateCompanyMutation();
  const [updateCompanyWithFile, { isLoading: isUpdatingCompanyWithFile }] =
    useUpdateCompanyWithFileMutation();

  // Profile form (for email and profile image)
  const profileForm = useForm<ProfileUpdateData>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      email: "",
      profileImage: "",
    },
  });

  // Combined profile data form
  const profileDataForm = useForm<ProfileData>({
    resolver: zodResolver(profileDataSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      bio: "",
      email: "",
      profileImage: "",
    },
  });

  // Company form
  const companyForm = useForm<CompanyUpdateData>({
    resolver: zodResolver(companyUpdateSchema),
    defaultValues: {
      name: "",
      description: "",
      website: "",
      address: "",
      logo: "",
    },
  });

  // Password form
  const passwordForm = useForm<PasswordChangeData>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  // File upload configuration
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ACCEPTED_IMAGE_TYPES = {
    "image/png": [".png"],
    "image/jpeg": [".jpg", ".jpeg"],
    "image/gif": [".gif"],
    "image/webp": [".webp"],
  };

  // Profile image dropzone
  const profileImageDropzone = useDropzone({
    accept: ACCEPTED_IMAGE_TYPES,
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE,
    onDrop: (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors[0]?.code === "file-too-large") {
          toast.error("Image file is too large. Maximum size is 5MB.");
        } else if (rejection.errors[0]?.code === "file-invalid-type") {
          toast.error(
            "Invalid file type. Please upload a PNG, JPG, JPEG, GIF, or WEBP file."
          );
        } else {
          toast.error("Failed to upload image. Please try again.");
        }
        return;
      }
      setProfileImageFile(acceptedFiles[0]);
      toast.success("Profile image selected successfully!");
    },
    onDropRejected: (rejectedFiles) => {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === "file-too-large") {
        toast.error("Image file is too large. Maximum size is 5MB.");
      } else if (rejection.errors[0]?.code === "file-invalid-type") {
        toast.error(
          "Invalid file type. Please upload a PNG, JPG, JPEG, GIF, or WEBP file."
        );
      }
    },
  });

  // Company logo dropzone
  const companyLogoDropzone = useDropzone({
    accept: ACCEPTED_IMAGE_TYPES,
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE,
    onDrop: (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors[0]?.code === "file-too-large") {
          toast.error("Image file is too large. Maximum size is 5MB.");
        } else if (rejection.errors[0]?.code === "file-invalid-type") {
          toast.error(
            "Invalid file type. Please upload a PNG, JPG, JPEG, GIF, or WEBP file."
          );
        } else {
          toast.error("Failed to upload image. Please try again.");
        }
        return;
      }
      setCompanyLogoFile(acceptedFiles[0]);
      toast.success("Company logo selected successfully!");
    },
    onDropRejected: (rejectedFiles) => {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === "file-too-large") {
        toast.error("Image file is too large. Maximum size is 5MB.");
      } else if (rejection.errors[0]?.code === "file-invalid-type") {
        toast.error(
          "Invalid file type. Please upload a PNG, JPG, JPEG, GIF, or WEBP file."
        );
      }
    },
  });

  // Load user data
  useEffect(() => {
    if (userData?.data) {
      const user = userData.data;
      profileForm.reset({
        email: user.email,
        profileImage: user.profileImage || "",
      });
    }
  }, [userData, profileForm]);

  // Load profile data
  useEffect(() => {
    if (profileData?.data && userData?.data) {
      const profile = profileData.data;
      const user = userData.data;
      profileDataForm.reset({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        phone: profile.phone || "",
        address: profile.address || "",
        bio: profile.bio || "",
        email: user.email || "",
        profileImage: profile.profileImage || "",
      });
    }
  }, [profileData, userData, profileDataForm]);

  // Load company data
  useEffect(() => {
    if (companyData?.data) {
      const company = companyData.data;
      companyForm.reset({
        name: company.name,
        description: company.description || "",
        website: company.website || "",
        address: company.address || "",
        logo: company.logo || "",
      });
    }
  }, [companyData, companyForm]);

  // Auth check
  useEffect(() => {
    if (!isLoadingAuth && (!isAuthenticated || user?.role !== "employer")) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, user, router, isLoadingAuth]);

  // Upload profile image via backend API
  const uploadProfileImageViaBackend = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("profileImage", file);
    formData.append("firstName", profileDataForm.getValues("firstName") || "");
    formData.append("lastName", profileDataForm.getValues("lastName") || "");
    formData.append("phone", profileDataForm.getValues("phone") || "");
    formData.append("address", profileDataForm.getValues("address") || "");
    formData.append("bio", profileDataForm.getValues("bio") || "");

    const result = await updateProfileWithFile(formData).unwrap();
    return (result.data as any).profileImage || "";
  };

  // Upload company logo via backend API
  const uploadCompanyLogoViaBackend = async (file: File): Promise<string> => {
    if (!companyId) {
      throw new Error("No company found");
    }

    const formData = new FormData();
    formData.append("logo", file);
    formData.append("name", companyForm.getValues("name") || "");
    formData.append("description", companyForm.getValues("description") || "");
    formData.append("website", companyForm.getValues("website") || "");
    formData.append("address", companyForm.getValues("address") || "");

    const result = await updateCompanyWithFile({
      id: companyId,
      formData,
    }).unwrap();
    return result.data.logo || "";
  };

  // Profile update handler
  const onProfileUpdate = async (data: ProfileUpdateData) => {
    setProfileError("");
    setProfileSuccess("");

    try {
      await updateProfile(data).unwrap();
      setProfileSuccess("Profile updated successfully!");
      refetchUser();
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to update profile";
      setProfileError(errorMessage);
      toast.error(errorMessage);
    }
  };

  // Combined profile update handler
  const onProfileDataUpdate = async (data: ProfileData) => {
    setProfileError("");
    setProfileSuccess("");

    try {
      let profileImageUrl = data.profileImage;

      // Upload new profile image if file is selected
      if (profileImageFile) {
        setIsUploadingProfileImage(true);
        try {
          profileImageUrl =
            await uploadProfileImageViaBackend(profileImageFile);
          toast.success("Profile image uploaded successfully!");
        } catch (error) {
          toast.error("Failed to upload profile image. Please try again.");
          setIsUploadingProfileImage(false);
          return;
        }
        setIsUploadingProfileImage(false);
      }

      // Update profile data (firstName, lastName, phone, address, bio, profileImage)
      const profileUpdateData = {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        address: data.address,
        bio: data.bio,
        profileImage: profileImageUrl,
      };
      await updateProfileData(profileUpdateData).unwrap();

      // Update email only
      const userUpdateData = {
        email: data.email,
      };
      await updateProfile(userUpdateData).unwrap();

      setProfileSuccess("Profile information updated successfully!");
      toast.success("Profile information updated successfully!");

      // Clear the file selection
      setProfileImageFile(null);

      // Refetch both profile data and user data to update the form
      refetchProfile();
      refetchUser();
    } catch (error: any) {
      const errorMessage =
        error?.data?.message || "Failed to update profile information";
      setProfileError(errorMessage);
      toast.error(errorMessage);
    }
  };

  // Company update handler
  const onCompanyUpdate = async (data: CompanyUpdateData) => {
    if (!companyId) {
      setCompanyError("No company found");
      return;
    }

    setCompanyError("");
    setCompanySuccess("");

    try {
      let logoUrl = data.logo;

      // Upload new company logo if file is selected
      if (companyLogoFile) {
        setIsUploadingCompanyLogo(true);
        try {
          logoUrl = await uploadCompanyLogoViaBackend(companyLogoFile);
          toast.success("Company logo uploaded successfully!");
        } catch (error) {
          toast.error("Failed to upload company logo. Please try again.");
          setIsUploadingCompanyLogo(false);
          return;
        }
        setIsUploadingCompanyLogo(false);
      }

      // Update company data
      const companyUpdateData = {
        ...data,
        logo: logoUrl,
      };
      await updateCompany({ id: companyId, data: companyUpdateData }).unwrap();
      setCompanySuccess("Company updated successfully!");
      toast.success("Company updated successfully!");

      // Clear the file selection
      setCompanyLogoFile(null);
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to update company";
      setCompanyError(errorMessage);
      toast.error(errorMessage);
    }
  };

  // Password change handler
  const onPasswordChange = async (data: PasswordChangeData) => {
    setPasswordError("");
    setPasswordSuccess("");

    try {
      await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      }).unwrap();

      setPasswordSuccess("Password changed successfully!");
      toast.success("Password changed successfully!");
      passwordForm.reset();
      setIsPasswordDialogOpen(false);
      await logout();
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to change password";
      setPasswordError(errorMessage);
      toast.error(errorMessage);
    }
  };

  // Loading states
  if (isLoadingAuth || isLoadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "employer") {
    return null;
  }

  const currentUser = userData?.data;
  const currentProfile = profileData?.data;
  const currentCompany = companyData?.data;
  const isLoadingProfile =
    isUpdatingProfileData ||
    isUpdatingProfileWithFile ||
    isUploadingProfileImage;
  const isLoadingCompany =
    isUpdatingCompany || isUpdatingCompanyWithFile || isUploadingCompanyLogo;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
              <p className="text-gray-600 mt-1">
                Manage your profile and company information
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              Profile Information
            </CardTitle>
            <CardDescription>
              Update your personal information and profile picture
            </CardDescription>
          </CardHeader>
          <CardContent>
            {profileError && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{profileError}</AlertDescription>
              </Alert>
            )}

            {profileSuccess && (
              <Alert className="mb-6 border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  {profileSuccess}
                </AlertDescription>
              </Alert>
            )}

            <form
              onSubmit={profileDataForm.handleSubmit(onProfileDataUpdate)}
              className="space-y-6"
            >
              {/* Profile Picture */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={currentProfile?.profileImage} />
                    <AvatarFallback>
                      {currentUser?.email?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    {...profileImageDropzone.getRootProps()}
                    className="absolute inset-0 rounded-full bg-black bg-opacity-50 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                  >
                    <input {...profileImageDropzone.getInputProps()} />
                    <Camera className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {currentProfile?.firstName} {currentProfile?.lastName}
                  </h3>
                  <p className="text-sm text-gray-500">{currentUser?.email}</p>
                  <Badge variant="secondary" className="mt-1">
                    {currentUser?.role}
                  </Badge>
                  <p className="text-xs text-gray-400 mt-1">
                    Click on the profile picture to upload a new image
                  </p>
                </div>
              </div>

              {profileImageFile && (
                <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                  <Camera className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-blue-800">
                    Selected: {profileImageFile.name}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setProfileImageFile(null)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Remove
                  </Button>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="Enter your first name"
                    disabled={isLoadingProfile}
                    {...profileDataForm.register("firstName")}
                  />
                  {profileDataForm.formState.errors.firstName && (
                    <p className="text-sm text-red-600">
                      {profileDataForm.formState.errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Enter your last name"
                    disabled={isLoadingProfile}
                    {...profileDataForm.register("lastName")}
                  />
                  {profileDataForm.formState.errors.lastName && (
                    <p className="text-sm text-red-600">
                      {profileDataForm.formState.errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="Enter your phone number"
                    disabled={isLoadingProfile}
                    {...profileDataForm.register("phone")}
                  />
                  {profileDataForm.formState.errors.phone && (
                    <p className="text-sm text-red-600">
                      {profileDataForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="Enter your address"
                    disabled={isLoadingProfile}
                    {...profileDataForm.register("address")}
                  />
                  {profileDataForm.formState.errors.address && (
                    <p className="text-sm text-red-600">
                      {profileDataForm.formState.errors.address.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself"
                  disabled={isUpdatingProfileData}
                  {...profileDataForm.register("bio")}
                  rows={4}
                />
                {profileDataForm.formState.errors.bio && (
                  <p className="text-sm text-red-600">
                    {profileDataForm.formState.errors.bio.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    disabled={isLoadingProfile}
                    {...profileDataForm.register("email")}
                  />
                  {profileDataForm.formState.errors.email && (
                    <p className="text-sm text-red-600">
                      {profileDataForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profileImage">Profile Image URL</Label>
                  <Input
                    id="profileImage"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    disabled={isLoadingProfile}
                    {...profileDataForm.register("profileImage")}
                  />
                  {profileDataForm.formState.errors.profileImage && (
                    <p className="text-sm text-red-600">
                      {profileDataForm.formState.errors.profileImage.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={
                    isLoadingProfile || !profileDataForm.formState.isValid
                  }
                  className="min-w-[120px]"
                >
                  {isLoadingProfile ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      {isUploadingProfileImage ? "Uploading..." : "Updating..."}
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Update Profile
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Company Information */}
        {currentCompany && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="h-5 w-5 mr-2" />
                Company Information
              </CardTitle>
              <CardDescription>
                Manage your company details and branding
              </CardDescription>
            </CardHeader>
            <CardContent>
              {companyError && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{companyError}</AlertDescription>
                </Alert>
              )}

              {companySuccess && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    {companySuccess}
                  </AlertDescription>
                </Alert>
              )}

              <form
                onSubmit={companyForm.handleSubmit(onCompanyUpdate)}
                className="space-y-6"
              >
                {/* Company Logo */}
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="h-20 w-20 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                      {currentCompany?.logo ? (
                        <img
                          src={currentCompany.logo}
                          alt="Company Logo"
                          className="h-16 w-16 object-cover rounded-lg"
                        />
                      ) : (
                        <Building2 className="h-8 w-8 text-gray-400" />
                      )}
                    </div>
                    <div
                      {...companyLogoDropzone.getRootProps()}
                      className="absolute inset-0 rounded-lg bg-black bg-opacity-50 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                    >
                      <input {...companyLogoDropzone.getInputProps()} />
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {currentCompany?.name}
                    </h3>
                    <p className="text-sm text-gray-500">Company Logo</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Click on the logo area to upload a new image
                    </p>
                  </div>
                </div>

                {companyLogoFile && (
                  <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                    <Camera className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-blue-800">
                      Selected: {companyLogoFile.name}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setCompanyLogoFile(null)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Remove
                    </Button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      disabled={isLoadingCompany}
                      {...companyForm.register("name")}
                    />
                    {companyForm.formState.errors.name && (
                      <p className="text-sm text-red-600">
                        {companyForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://example.com"
                      disabled={isLoadingCompany}
                      {...companyForm.register("website")}
                    />
                    {companyForm.formState.errors.website && (
                      <p className="text-sm text-red-600">
                        {companyForm.formState.errors.website.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Tell us about your company..."
                    disabled={isUpdatingCompany}
                    {...companyForm.register("description")}
                  />
                  {companyForm.formState.errors.description && (
                    <p className="text-sm text-red-600">
                      {companyForm.formState.errors.description.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main St, City, State 12345"
                    disabled={isUpdatingCompany}
                    {...companyForm.register("address")}
                  />
                  {companyForm.formState.errors.address && (
                    <p className="text-sm text-red-600">
                      {companyForm.formState.errors.address.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="logo">Company Logo URL</Label>
                  <Input
                    id="logo"
                    placeholder="https://example.com/logo.png"
                    disabled={isUpdatingCompany}
                    {...companyForm.register("logo")}
                  />
                  {companyForm.formState.errors.logo && (
                    <p className="text-sm text-red-600">
                      {companyForm.formState.errors.logo.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={
                      isLoadingCompany || !companyForm.formState.isValid
                    }
                    className="min-w-[120px]"
                  >
                    {isLoadingCompany ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        {isUploadingCompanyLogo
                          ? "Uploading..."
                          : "Updating..."}
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Update Company
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lock className="h-5 w-5 mr-2" />
              Security Settings
            </CardTitle>
            <CardDescription>
              Manage your password and security preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Password</h3>
                <p className="text-sm text-gray-500">
                  Change your password to keep your account secure
                </p>
              </div>
              <Dialog
                open={isPasswordDialogOpen}
                onOpenChange={setIsPasswordDialogOpen}
              >
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Edit className="h-4 w-4 mr-2" />
                    Change Password
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Change Password</DialogTitle>
                    <DialogDescription>
                      Enter your current password and choose a new one
                    </DialogDescription>
                  </DialogHeader>

                  {passwordError && (
                    <Alert variant="destructive" className="mb-4">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{passwordError}</AlertDescription>
                    </Alert>
                  )}

                  {passwordSuccess && (
                    <Alert className="mb-4 border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        {passwordSuccess}
                      </AlertDescription>
                    </Alert>
                  )}

                  <form
                    onSubmit={passwordForm.handleSubmit(onPasswordChange)}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        disabled={isChangingPassword}
                        {...passwordForm.register("currentPassword")}
                      />
                      {passwordForm.formState.errors.currentPassword && (
                        <p className="text-sm text-red-600">
                          {
                            passwordForm.formState.errors.currentPassword
                              .message
                          }
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        disabled={isChangingPassword}
                        {...passwordForm.register("newPassword")}
                      />
                      {passwordForm.formState.errors.newPassword && (
                        <p className="text-sm text-red-600">
                          {passwordForm.formState.errors.newPassword.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">
                        Confirm New Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        disabled={isChangingPassword}
                        {...passwordForm.register("confirmPassword")}
                      />
                      {passwordForm.formState.errors.confirmPassword && (
                        <p className="text-sm text-red-600">
                          {
                            passwordForm.formState.errors.confirmPassword
                              .message
                          }
                        </p>
                      )}
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsPasswordDialogOpen(false)}
                        disabled={isChangingPassword}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={
                          isChangingPassword || !passwordForm.formState.isValid
                        }
                        className="min-w-[120px]"
                      >
                        {isChangingPassword ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Changing...
                          </>
                        ) : (
                          "Change Password"
                        )}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
