/**
 * CandidateList Component
 * 
 * Displays a ranked list of candidates for a specific job.
 * Shows candidate name, job title, and match score with color-coded badge.
 * Supports selection and highlighting.
 * 
 * Design Philosophy: Modern Professional
 * - Clean list layout with clear visual hierarchy
 * - Color-coded match score badges
 * - Smooth selection transitions
 * - Responsive to user interactions
 */

import { CandidateWithScore, getScoreBadgeVariant, getScoreBadgeColor } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface CandidateListProps {
  candidates: CandidateWithScore[];
  selectedId?: string;
  onSelect?: (candidate: CandidateWithScore) => void;
  loading?: boolean;
  emptyMessage?: string;
}

export default function CandidateList({
  candidates,
  selectedId,
  onSelect,
  loading = false,
  emptyMessage = "No candidates found",
}: CandidateListProps) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-4 border border-border/50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-6 w-12" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <User className="h-12 w-12 text-muted-foreground/30 mb-3" />
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {candidates.map((candidate) => {
        const isSelected = selectedId === candidate.id;
        const matchScore = candidate.aiResult?.matchScore ?? 0;
        const scoreVariant = getScoreBadgeVariant(matchScore);
        const scoreColor = getScoreBadgeColor(scoreVariant);

        return (
          <button
            key={candidate.id}
            onClick={() => onSelect?.(candidate)}
            className={cn(
              "w-full text-left p-4 rounded-lg border transition-all duration-200",
              "hover:shadow-md hover:border-primary/30",
              isSelected
                ? "bg-primary/5 border-primary shadow-sm"
                : "bg-background border-border/50 hover:bg-muted/50"
            )}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground truncate">
                    {candidate.firstName} {candidate.lastName}
                  </h3>
                  {isSelected && (
                    <ChevronRight className="h-4 w-4 text-primary flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">{candidate.email}</p>
              </div>

              {matchScore > 0 ? (
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <Badge className={cn("font-semibold", scoreColor)}>
                    {matchScore}%
                  </Badge>
                  <span className="text-xs text-muted-foreground font-medium">
                    {scoreVariant === "excellent"
                      ? "Excellent"
                      : scoreVariant === "good"
                        ? "Good"
                        : scoreVariant === "fair"
                          ? "Fair"
                          : "Poor"}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <Badge variant="outline" className="text-muted-foreground">
                    Not Scored
                  </Badge>
                  <span className="text-xs text-muted-foreground font-medium">
                    Pending
                  </span>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
