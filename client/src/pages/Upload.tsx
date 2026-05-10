/**
 * Upload Page
 * 
 * Dedicated page for candidates to upload their CVs.
 * Features the UploadForm component with supporting content.
 * 
 * Design Philosophy: Modern Professional
 * - Clean, focused layout
 * - Clear call-to-action
 * - Helpful instructions
 */

import { useLocation } from "wouter";
import UploadForm from "@/components/UploadForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, AlertCircle, Info } from "lucide-react";

export default function Upload() {
  const [, navigate] = useLocation();

  const handleUploadSuccess = (data: { candidateId: string; cvUploadId: string }) => {
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container py-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="gap-2 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Submit Your CV</h1>
          <p className="text-muted-foreground mt-2">
            Upload your resume to apply for positions and get an AI-powered match analysis.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <UploadForm onSuccess={handleUploadSuccess} />
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* How It Works */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">How It Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    icon: CheckCircle2,
                    title: "Submit Your CV",
                    description: "Upload your resume in PDF format",
                  },
                  {
                    icon: CheckCircle2,
                    title: "AI Analysis",
                    description: "Our AI analyzes your CV against job requirements",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Get Score",
                    description: "Receive a match score and detailed feedback",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Next Steps",
                    description: "Recruiters review your profile and reach out",
                  },
                ].map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="flex gap-3">
                      <Icon className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm text-foreground">{step.title}</p>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-medium text-sm text-foreground mb-1">File Format</p>
                  <p className="text-sm text-muted-foreground">PDF files only</p>
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground mb-1">File Size</p>
                  <p className="text-sm text-muted-foreground">Maximum 5MB</p>
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground mb-1">Information</p>
                  <p className="text-sm text-muted-foreground">
                    Provide accurate contact information for recruiters to reach you
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-amber-200 bg-amber-50/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  Pro Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-amber-900">
                  Include relevant keywords from the job description in your CV to improve your match score.
                </p>
                <p className="text-amber-900">
                  Highlight your most relevant experience and skills for the position.
                </p>
                <p className="text-amber-900">
                  Ensure your contact information is up to date and correct.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
