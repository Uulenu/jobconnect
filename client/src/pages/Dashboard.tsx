/**
 * Dashboard Page
 * 
 * Recruiter dashboard with two-panel layout:
 * - Left panel (30%): Candidate list ranked by match score
 * - Right panel (70%): Selected candidate details with AI analysis
 * 
 * Design Philosophy: Modern Professional
 * - Asymmetric layout emphasizing data focus
 * - Smooth transitions between candidates
 * - Clear visual hierarchy
 * - Responsive design for different screen sizes
 */

import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import CandidateList from "@/components/CandidateList";
import CandidateDetail from "@/components/CandidateDetail";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { CandidateWithScore, Candidate } from "@/lib/types";
import { getCandidatesForJob, getJobs, getDashboardStats } from "@/lib/api";
import { mockJobs } from "@/lib/mockData";
import { Search, BarChart3, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const [selectedJobId, setSelectedJobId] = useState<string>(mockJobs[0]?.id || "");
  const [candidates, setCandidates] = useState<CandidateWithScore[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateWithScore | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<{
    totalCandidates: number;
    averageScore: number;
  } | null>(null);

  // Load candidates when job changes
  useEffect(() => {
    const loadCandidates = async () => {
      setLoading(true);
      try {
        const response = await getCandidatesForJob(selectedJobId);
        if (response.success && response.data) {
          setCandidates(response.data);
          setSelectedCandidate(response.data[0] || null);

          // Load stats
          const statsResponse = await getDashboardStats(selectedJobId);
          if (statsResponse.success && statsResponse.data) {
            setStats({
              totalCandidates: statsResponse.data.totalCandidates,
              averageScore: statsResponse.data.averageScore,
            });
          }
        } else {
          toast.error(response.error || "Failed to load candidates");
        }
      } catch (err) {
        toast.error("An error occurred while loading candidates");
      } finally {
        setLoading(false);
      }
    };

    loadCandidates();
  }, [selectedJobId]);

  // Filter candidates based on search query
  const filteredCandidates = candidates.filter(
    (c) =>
      c.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCandidateSelect = (candidate: CandidateWithScore) => {
    setSelectedCandidate(candidate);
  };

  const handleStatusChange = (updatedCandidate: Candidate) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === updatedCandidate.id ? { ...c, ...updatedCandidate } : c))
    );
    if (selectedCandidate?.id === updatedCandidate.id) {
      setSelectedCandidate((prev) => (prev ? { ...prev, ...updatedCandidate } : null));
    }
  };

  const handleScoreComplete = (updatedCandidate: CandidateWithScore) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === updatedCandidate.id ? updatedCandidate : c))
    );
    setSelectedCandidate(updatedCandidate);
  };

  const selectedJob = mockJobs.find((j) => j.id === selectedJobId);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Recruiter Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Review and score candidates for your open positions
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <ArrowRight className="h-4 w-4" />
              Back to Home
            </Button>
          </div>

          {/* Job Selection and Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-medium text-foreground">Select Job Position</label>
              <Select value={selectedJobId} onValueChange={setSelectedJobId} disabled={loading}>
                <SelectTrigger className="border-border/50">
                  <SelectValue />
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

            {stats && (
              <>
                <div className="bg-muted/50 p-3 rounded-lg border border-border/50">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                    Total Candidates
                  </p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalCandidates}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg border border-border/50">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                    Avg. Match Score
                  </p>
                  <p className="text-2xl font-bold text-primary">{stats.averageScore}%</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-6">
        {selectedJob && (
          <div className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold text-foreground mb-1">{selectedJob.title}</h2>
                <p className="text-sm text-muted-foreground">{selectedJob.location}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                  Required Skills
                </p>
                <div className="flex flex-wrap gap-1 justify-end">
                  {selectedJob.requiredSkills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                  {selectedJob.requiredSkills.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{selectedJob.requiredSkills.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Two-Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-280px)]">
          {/* Left Panel - Candidate List (30%) */}
          <div className="lg:col-span-4 flex flex-col">
            <Card className="flex-1 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-border/50 flex-shrink-0">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Candidates (Ranked)
                </h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search candidates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-border/50 text-sm"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <CandidateList
                  candidates={filteredCandidates}
                  selectedId={selectedCandidate?.id}
                  onSelect={handleCandidateSelect}
                  loading={loading}
                  emptyMessage={
                    searchQuery
                      ? "No candidates match your search"
                      : "No candidates found for this position"
                  }
                />
              </div>
            </Card>
          </div>

          {/* Right Panel - Candidate Details (70%) */}
          <div className="lg:col-span-8 flex flex-col">
            <CandidateDetail
              candidate={selectedCandidate}
              loading={loading}
              onStatusChange={handleStatusChange}
              onScoreComplete={handleScoreComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
