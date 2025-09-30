"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, FileText, AlertCircle } from "lucide-react";
import { useCreateApplicationMutation } from "@/redux/features/applicationApi";
import { useGetResumesQuery } from "@/redux/features/resumeApi";
import { toast } from "sonner";

interface JobApplicationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
  jobTitle: string;
  companyName: string;
}

export function JobApplicationDialog({
  isOpen,
  onClose,
  jobId,
  jobTitle,
  companyName,
}: JobApplicationDialogProps) {
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch user's resumes
  const { data: resumesData, isLoading: isLoadingResumes } =
    useGetResumesQuery();
  const resumes = resumesData?.data || [];

  // Create application mutation
  const [createApplication, { isLoading: isCreating }] =
    useCreateApplicationMutation();

  // Reset form when dialog opens/closes
  useEffect(() => {
    if (isOpen) {
      setSelectedResumeId("");
      setCoverLetter("");
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedResumeId) {
      toast.error("Please select a resume");
      return;
    }

    setIsSubmitting(true);

    try {
      await createApplication({
        jobId,
        resumeId: selectedResumeId,
        coverLetter: coverLetter.trim() || undefined,
      }).unwrap();

      toast.success("Application submitted successfully!");
      onClose();
    } catch (error: any) {
      console.error("Application error:", error);

      if (error?.data?.message?.includes("already applied")) {
        toast.error("You have already applied for this job");
      } else if (error?.data?.message?.includes("Job not found")) {
        toast.error("This job is no longer available");
      } else if (error?.data?.message?.includes("Resume not found")) {
        toast.error("Selected resume not found. Please try again");
      } else {
        toast.error(
          error?.data?.message ||
            "Failed to submit application. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Apply for {jobTitle}
          </DialogTitle>
          <DialogDescription>
            Apply for the position at {companyName}. Please select your resume
            and optionally add a cover letter.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Resume Selection */}
          <div className="space-y-2">
            <Label htmlFor="resume" className="text-sm font-medium">
              Select Resume *
            </Label>
            {isLoadingResumes ? (
              <div className="flex items-center gap-2 p-3 border rounded-md">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm text-gray-600">
                  Loading resumes...
                </span>
              </div>
            ) : resumes.length === 0 ? (
              <div className="flex items-center gap-2 p-3 border border-amber-200 rounded-md bg-amber-50">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <div className="text-sm">
                  <p className="text-amber-800 font-medium">No resumes found</p>
                  <p className="text-amber-700">
                    Please upload a resume first before applying for jobs.
                  </p>
                </div>
              </div>
            ) : (
              <Select
                value={selectedResumeId}
                onValueChange={setSelectedResumeId}
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a resume" />
                </SelectTrigger>
                <SelectContent>
                  {resumes.map((resume) => (
                    <SelectItem key={resume.id} value={resume.id}>
                      <div className="flex items-center gap-2">
                        <span>{resume.title}</span>
                        {resume.isDefault && (
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            Default
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Cover Letter */}
          <div className="space-y-2">
            <Label htmlFor="coverLetter" className="text-sm font-medium">
              Cover Letter (Optional)
            </Label>
            <Textarea
              id="coverLetter"
              placeholder="Write a cover letter to introduce yourself and explain why you're interested in this position..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              disabled={isSubmitting}
              rows={6}
              maxLength={2000}
              className="resize-none"
            />
            <div className="text-xs text-gray-500 text-right">
              {coverLetter.length}/2000 characters
            </div>
          </div>

          {/* Application Tips */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h4 className="text-sm font-medium text-blue-900 mb-2">
              Application Tips:
            </h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>
                • Make sure your resume is up-to-date and relevant to this
                position
              </li>
              <li>
                • A well-written cover letter can help you stand out from other
                candidates
              </li>
              <li>• Highlight your relevant skills and experience</li>
              <li>• Keep your cover letter concise and professional</li>
            </ul>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                isSubmitting || !selectedResumeId || resumes.length === 0
              }
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
