"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

import {
  useCreateResumeMutation,
  useDeleteResumeMutation,
  useGetResumesQuery,
  useSetDefaultResumeMutation,
  useUpdateResumeMutation,
} from "@/redux/features/resumeApi";

import {
  Loader2,
  FileUp,
  Trash2,
  Star,
  Download,
  Pencil,
  Save,
} from "lucide-react";

// Removed react-pdf preview

const uploadSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  isDefault: z.boolean().optional().default(false),
  resumeFile: z
    .any()
    .refine((value: unknown) => {
      if (!value) return false;
      const files = value as FileList | File;
      const file =
        (files as any).length !== undefined
          ? (files as FileList)[0]
          : (files as File);
      return !!file;
    }, "Resume file is required")
    .refine((value: unknown) => {
      if (!value) return true;
      const files = value as FileList | File;
      const file =
        (files as any).length !== undefined
          ? (files as FileList)[0]
          : (files as File);
      return file.size <= 10 * 1024 * 1024;
    }, "File must be 10MB or less"),
});

type UploadForm = z.infer<typeof uploadSchema>;

const MyResume = () => {
  const { user, isAuthenticated, isLoading: isLoadingAuth } = useAuth();
  const router = useRouter();

  // Removed preview state
  const [renameId, setRenameId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState<string>("");

  const {
    data: resumesData,
    isLoading: isLoadingResumes,
    refetch,
  } = useGetResumesQuery();

  const [createResume, { isLoading: isCreating }] = useCreateResumeMutation();
  const [deleteResume, { isLoading: isDeleting }] = useDeleteResumeMutation();
  const [setDefault, { isLoading: isSettingDefault }] =
    useSetDefaultResumeMutation();
  const [updateResume, { isLoading: isUpdating }] = useUpdateResumeMutation();

  const form = useForm<UploadForm>({
    resolver: zodResolver(uploadSchema),
    defaultValues: { title: "My Resume", isDefault: false, resumeFile: null },
  });

  useEffect(() => {
    if (!isLoadingAuth && (!isAuthenticated || user?.role !== "jobSeeker")) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, isLoadingAuth, user, router]);

  const resumes = useMemo(() => resumesData?.data ?? [], [resumesData]);

  const onUpload = async (values: UploadForm) => {
    try {
      const fileList = (values as any).resumeFile as FileList | undefined;
      const file = fileList ? fileList[0] : null;
      if (!file) {
        toast.error("Please choose a file to upload");
        return;
      }

      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("isDefault", String(Boolean(values.isDefault)));
      formData.append("resumeFile", file, file.name);

      await createResume(formData).unwrap();
      toast.success("Resume uploaded successfully");
      form.reset({ title: "My Resume", isDefault: false, resumeFile: null });
      await refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to upload resume");
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteResume(id).unwrap();
      toast.success("Resume deleted");
      await refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete resume");
    }
  };

  const onSetDefault = async (id: string) => {
    try {
      await setDefault(id).unwrap();
      toast.success("Default resume set");
      await refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to set default");
    }
  };

  const onStartRename = (id: string, currentTitle: string) => {
    setRenameId(id);
    setRenameValue(currentTitle);
  };

  const downloadFile = async (remoteUrl: string, suggestedName?: string) => {
    try {
      const res = await fetch(remoteUrl, { mode: "cors" });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = suggestedName || "resume";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      toast.error("Failed to download file");
    }
  };

  const onConfirmRename = async () => {
    if (!renameId) return;
    try {
      await updateResume({
        id: renameId,
        data: { title: renameValue },
      }).unwrap();
      toast.success("Resume renamed");
      setRenameId(null);
      setRenameValue("");
      await refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to rename resume");
    }
  };

  const isBusy = isCreating || isDeleting || isSettingDefault || isUpdating;

  if (isLoadingAuth || isLoadingResumes) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "jobSeeker") return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Resume</h1>
              <p className="text-gray-600 mt-1">
                Upload, manage, and preview your resumes
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileUp className="h-5 w-5 mr-2" /> Upload Resume
            </CardTitle>
            <CardDescription>PDF or DOCX up to 10MB</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={form.handleSubmit(onUpload)}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
            >
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Senior Developer Resume"
                  {...form.register("title")}
                  disabled={isBusy}
                />
                {form.formState.errors.title && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors.title.message}
                  </p>
                )}
              </div>
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="resumeFile">Resume File</Label>
                <Input
                  id="resumeFile"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  {...form.register("resumeFile")}
                  disabled={isBusy}
                />
                {form.formState.errors.resumeFile && (
                  <p className="text-sm text-red-600">
                    {String(form.formState.errors.resumeFile.message)}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-2 md:col-span-1">
                <Checkbox
                  id="isDefault"
                  checked={form.watch("isDefault")}
                  onCheckedChange={(v: boolean | "indeterminate") =>
                    form.setValue("isDefault", Boolean(v))
                  }
                  disabled={isBusy}
                />
                <Label htmlFor="isDefault">Set as default</Label>
              </div>
              <div className="md:col-span-3 flex justify-end">
                <Button
                  type="submit"
                  disabled={isBusy}
                  className="min-w-[140px]"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                      Uploading...
                    </>
                  ) : (
                    <>
                      <FileUp className="h-4 w-4 mr-2" /> Upload
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Resumes</CardTitle>
            <CardDescription>
              Manage and preview your uploaded resumes
            </CardDescription>
          </CardHeader>
          <CardContent>
            {resumes.length === 0 ? (
              <Alert>
                <AlertDescription>
                  You have not uploaded any resumes yet.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-4">
                {resumes.map((r: any) => (
                  <div
                    key={r.id}
                    className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg p-4 bg-white"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {renameId === r.id ? (
                          <div className="flex items-center space-x-2">
                            <Input
                              value={renameValue}
                              onChange={(e) => setRenameValue(e.target.value)}
                              className="w-64"
                              disabled={isBusy}
                            />
                            <Button
                              size="sm"
                              onClick={onConfirmRename}
                              disabled={isBusy}
                            >
                              <Save className="h-4 w-4 mr-1" /> Save
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setRenameId(null);
                                setRenameValue("");
                              }}
                              disabled={isBusy}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <>
                            <h3 className="text-lg font-medium text-gray-900">
                              {r.title}
                            </h3>
                            {r.isDefault && <Badge>Default</Badge>}
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3 md:mt-0">
                      <Button
                        variant="outline"
                        onClick={() =>
                          downloadFile(r.fileUrl, `${r.title || "resume"}.pdf`)
                        }
                      >
                        <Download className="h-4 w-4 mr-1" /> Download
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => onStartRename(r.id, r.title)}
                      >
                        <Pencil className="h-4 w-4 mr-1" /> Rename
                      </Button>
                      {!r.isDefault && (
                        <Button
                          variant="outline"
                          onClick={() => onSetDefault(r.id)}
                          disabled={isBusy}
                        >
                          <Star className="h-4 w-4 mr-1" /> Set Default
                        </Button>
                      )}
                      <Button
                        variant="destructive"
                        onClick={() => onDelete(r.id)}
                        disabled={isBusy}
                      >
                        <Trash2 className="h-4 w-4 mr-1" /> Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Preview removed */}
      </div>
    </div>
  );
};

export default MyResume;
