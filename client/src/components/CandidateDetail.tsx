/**
 * CandidateDetail Component
 * 
 * Displays comprehensive candidate information including:
 * - Personal details (name, email, phone)
 * - Match score with progress bar
 * - AI-generated strengths and weaknesses
 * - AI summary paragraph
 * - Action buttons for scoring and status updates
 * 
 * Design Philosophy: Modern Professional
 * - Clear information hierarchy
 * - Visual emphasis on match score
 * - Organized sections with subtle dividers
 * - Smooth animations and transitions
 */

import { CandidateWithScore, getScoreBadgeVariant, getScoreBadgeColor } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { triggerScoring, updateCandidateStatus } from "@/lib/api";
import { Candidate } from "@/lib/types";
import { CheckCircle2, AlertCircle, Zap, Mail, Phone, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CandidateDetailProps {
  candidate: CandidateWithScore | null;
  loading?: boolean;
  onScoreComplete?: (candidate: CandidateWithScore) => void;
  onStatusChange?: (candidate: Candidate) => void;
}

export default function CandidateDetail({
  candidate,
  loading = false,
  onScoreComplete,
  onStatusChange,
}: CandidateDetailProps) {
  const [scoring, setScoring] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const handleTriggerScore = async () => {
    if (!candidate?.cvUpload?.id || !candidate?.jobId) {
      toast.error("Missing required information for scoring");
      return;
    }

    setScoring(true);
    try {
      const response = await triggerScoring({
        cvUploadId: candidate.cvUpload.id,
        jobId: candidate.jobId,
      });

      if (response.success && response.data) {
        toast.success("Scoring completed successfully!");
        onScoreComplete?.({
          ...candidate,
          aiResult: response.data,
        });
      } else {
        toast.error(response.error || "Scoring failed");
      }
    } catch (err) {
      toast.error("An error occurred during scoring");
    } finally {
      setScoring(false);
    }
  };

  const handleStatusChange = async (status: Candidate["status"]) => {
    if (!candidate?.id) return;

    setUpdatingStatus(true);
    try {
      const response = await updateCandidateStatus(candidate.id, status);

      if (response.success && response.data) {
        toast.success(`Status updated to ${status}`);
        onStatusChange?.(response.data);
      } else {
        toast.error(response.error || "Failed to update status");
      }
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (!candidate) {
    return (
      <Card className="h-full flex flex-col">
        <CardHeader className="border-b border-border/50">
          <CardTitle>Select a Candidate</CardTitle>
          <CardDescription>Choose a candidate from the list to view details</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">No candidate selected</p>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="h-full flex flex-col">
        <CardHeader className="border-b border-border/50">
          <Skeleton className="h-6 w-40 mb-2" />
          <Skeleton className="h-4 w-32" />
        </CardHeader>
        <CardContent className="flex-1 space-y-6 pt-6">
          <Skeleton className="h-32" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </CardContent>
      </Card>
    );
  }

  const matchScore = candidate.aiResult?.matchScore ?? 0;
  const scoreVariant = getScoreBadgeVariant(matchScore);
  const scoreColor = getScoreBadgeColor(scoreVariant);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="border-b border-border/50">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-2xl">
              {candidate.firstName} {candidate.lastName}
            </CardTitle>
            <CardDescription className="mt-2">{candidate.email}</CardDescription>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "capitalize flex-shrink-0",
              candidate.status === "new" && "bg-blue-50 text-blue-700 border-blue-200",
              candidate.status === "reviewed" && "bg-amber-50 text-amber-700 border-amber-200",
              candidate.status === "shortlisted" && "bg-emerald-50 text-emerald-700 border-emerald-200",
              candidate.status === "rejected" && "bg-red-50 text-red-700 border-red-200",
              candidate.status === "hired" && "bg-green-50 text-green-700 border-green-200"
            )}
          >
            {candidate.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto pt-6 space-y-6">
        {/* Contact Information */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Contact Information
          </h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <a href={`mailto:${candidate.email}`} className="text-primary hover:underline">
                {candidate.email}
              </a>
            </div>
            {candidate.phone && (
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <a href={`tel:${candidate.phone}`} className="text-primary hover:underline">
                  {candidate.phone}
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border/50" />

        {/* Match Score Section */}
        {candidate.aiResult ? (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              AI Match Analysis
            </h3>

            <div className="space-y-3">
              <div className="flex items-end justify-between">
                <span className="text-sm font-medium text-foreground">Match Score</span>
                <span className={cn("text-3xl font-bold", scoreColor)}>
                  {matchScore}%
                </span>
              </div>
              <Progress value={matchScore} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {scoreVariant === "excellent"
                  ? "Excellent match for this position"
                  : scoreVariant === "good"
                    ? "Good match for this position"
                    : scoreVariant === "fair"
                      ? "Fair match for this position"
                      : "Poor match for this position"}
              </p>
            </div>

            {/* Strengths */}
            {candidate.aiResult.strengths.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground">Strengths</span>
                </div>
                <ul className="space-y-1 ml-6">
                  {candidate.aiResult.strengths.map((strength, idx) => (
                    <li key={idx} className="text-sm text-foreground">
                      <span className="text-emerald-600 font-medium">•</span> {strength}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Weaknesses */}
            {candidate.aiResult.weaknesses.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground">Weaknesses</span>
                </div>
                <ul className="space-y-1 ml-6">
                  {candidate.aiResult.weaknesses.map((weakness, idx) => (
                    <li key={idx} className="text-sm text-foreground">
                      <span className="text-amber-600 font-medium">•</span> {weakness}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Summary */}
            {candidate.aiResult.summary && (
              <div className="space-y-2 bg-muted/50 p-3 rounded-lg border border-border/50">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  AI Summary
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {candidate.aiResult.summary}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              AI Analysis
            </h3>
            <div className="bg-muted/30 p-4 rounded-lg border border-dashed border-border/50 text-center">
              <Zap className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-3">
                No AI analysis yet. Click the button below to trigger scoring.
              </p>
              <Button
                onClick={handleTriggerScore}
                disabled={scoring}
                variant="outline"
                size="sm"
                className="w-full"
              >
                {scoring ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Trigger AI Scoring
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        <div className="border-t border-border/50" />

        {/* Status Update */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Update Status
          </h3>
          <Select value={candidate.status} onValueChange={handleStatusChange} disabled={updatingStatus}>
            <SelectTrigger className="border-border/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="reviewed">Reviewed</SelectItem>
              <SelectItem value="shortlisted">Shortlisted</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="hired">Hired</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
