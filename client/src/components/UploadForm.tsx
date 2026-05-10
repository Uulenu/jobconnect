/**
 * UploadForm Component
 * 
 * Allows candidates to upload their CV and provide basic information.
 * Handles file validation, form submission, and error states.
 * 
 * Design Philosophy: Modern Professional
 * - Clean form layout with clear field hierarchy
 * - Smooth transitions and loading states
 * - Validation feedback with helpful error messages
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { UploadFormData } from "@/lib/types";
import { uploadCV } from "@/lib/api";
import { mockJobs } from "@/lib/mockData";
import { Upload, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface UploadFormProps {
  onSuccess?: (data: { candidateId: string; cvUploadId: string }) => void;
  onError?: (error: string) => void;
}

export default function UploadForm({ onSuccess, onError }: UploadFormProps) {
  const [formData, setFormData] = useState<Partial<UploadFormData>>({
    jobId: mockJobs[0]?.id || "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof UploadFormData
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleJobChange = (jobId: string) => {
    setFormData((prev) => ({
      ...prev,
      jobId,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        setError("Only PDF files are accepted");
        setSelectedFile(null);
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB");
        setSelectedFile(null);
        return;
      }

      setError(null);
      setSelectedFile(file);
    }
  };

  const validateForm = (): boolean => {
    if (!formData.firstName?.trim()) {
      setError("First name is required");
      return false;
    }
    if (!formData.lastName?.trim()) {
      setError("Last name is required");
      return false;
    }
    if (!formData.email?.trim()) {
      setError("Email is required");
      return false;
    }
    if (!selectedFile) {
      setError("Please select a CV file");
      return false;
    }
    if (!formData.jobId) {
      setError("Please select a job position");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const uploadData: UploadFormData = {
        jobId: formData.jobId!,
        firstName: formData.firstName!,
        lastName: formData.lastName!,
        email: formData.email!,
        phone: formData.phone,
        cvFile: selectedFile!,
      };

      const response = await uploadCV(uploadData);

      if (response.success && response.data) {
        setSuccess(true);
        toast.success("CV uploaded successfully!");
        onSuccess?.(response.data);

        setTimeout(() => {
          setFormData({
            jobId: mockJobs[0]?.id || "",
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
          });
          setSelectedFile(null);
          setSuccess(false);
        }, 2000);
      } else {
        const errorMsg = response.error || "Upload failed. Please try again.";
        setError(errorMsg);
        onError?.(errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred";
      setError(errorMsg);
      onError?.(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="border-b border-border/50">
        <CardTitle className="text-2xl font-bold text-foreground">Upload Your CV</CardTitle>
        <CardDescription className="text-muted-foreground mt-2">
          Submit your resume for the position you are interested in. We will analyze it using AI to
          determine your match score.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive" className="bg-red-50 border-red-200">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-red-800">{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="bg-emerald-50 border-emerald-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <AlertDescription className="text-emerald-800">
                Your CV has been uploaded successfully!
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              Personal Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-sm font-medium">
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  placeholder="Alex"
                  value={formData.firstName || ""}
                  onChange={(e) => handleInputChange(e, "firstName")}
                  disabled={loading}
                  className="border-border/50 focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-sm font-medium">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  placeholder="Rodriguez"
                  value={formData.lastName || ""}
                  onChange={(e) => handleInputChange(e, "lastName")}
                  disabled={loading}
                  className="border-border/50 focus:border-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="alex@example.com"
                value={formData.email || ""}
                onChange={(e) => handleInputChange(e, "email")}
                disabled={loading}
                className="border-border/50 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Phone (Optional)
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1-555-0000"
                value={formData.phone || ""}
                onChange={(e) => handleInputChange(e, "phone")}
                disabled={loading}
                className="border-border/50 focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              Position
            </h3>

            <div className="space-y-2">
              <Label htmlFor="job" className="text-sm font-medium">
                Select Job Position *
              </Label>
              <Select value={formData.jobId || ""} onValueChange={handleJobChange} disabled={loading}>
                <SelectTrigger id="job" className="border-border/50">
                  <SelectValue placeholder="Choose a position..." />
                </SelectTrigger>
                <SelectContent>
                  {mockJobs.map((job) => (
                    <SelectItem key={job.id} value={job.id}>
                      {job.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              CV Upload
            </h3>

            <div className="space-y-2">
              <Label htmlFor="cv" className="text-sm font-medium">
                Upload CV (PDF) *
              </Label>
              <div className="relative border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/30">
                <input
                  id="cv"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  disabled={loading}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {selectedFile ? selectedFile.name : "Drag and drop your CV here"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      or click to select a PDF file (max 5MB)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border/50">
            <Button
              type="submit"
              disabled={loading || success}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 rounded-lg transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : success ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Upload Complete
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Submit CV
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
