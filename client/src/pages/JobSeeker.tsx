/**
 * Job Seeker Page
 * 
 * Interface for job seekers to:
 * - Browse available job postings
 * - Filter and search for jobs
 * - View detailed job information
 * - Apply to positions
 * - Track application status
 * 
 * Design Philosophy: Modern Professional
 * - Clean job listing interface
 * - Easy filtering and search
 * - Quick application process
 * - Application tracking
 */

import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  DollarSign,
  Briefcase,
  Heart,
  Share2,
  ArrowLeft,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import { mockJobs } from "@/lib/mockData";

export default function JobSeeker() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedJob, setSelectedJob] = useState<(typeof mockJobs)[0] | null>(null);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("browse");

  const locations = ["all", ...Array.from(new Set(mockJobs.map((j) => j.location)))];

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation =
      selectedLocation === "all" || job.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  const handleApply = () => {
    if (selectedJob && !appliedJobs.includes(selectedJob.id)) {
      setAppliedJobs([...appliedJobs, selectedJob.id]);
      setIsApplyDialogOpen(false);
    }
  };

  const handleSaveJob = (jobId: string) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter((id) => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const applications = mockJobs
    .filter((j) => appliedJobs.includes(j.id))
    .map((j) => ({
      ...j,
      appliedDate: new Date().toLocaleDateString(),
      status: Math.random() > 0.5 ? "reviewing" : "pending",
    }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Job Seeker</h1>
              <p className="text-muted-foreground mt-1">
                Find and apply to your next opportunity
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="browse" className="gap-2">
              <Briefcase className="h-4 w-4" />
              <span className="hidden sm:inline">Browse Jobs</span>
            </TabsTrigger>
            <TabsTrigger value="applications" className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              <span className="hidden sm:inline">Applications</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="gap-2">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Saved</span>
            </TabsTrigger>
          </TabsList>

          {/* Browse Jobs Tab */}
          <TabsContent value="browse" className="space-y-4">
            {/* Filters */}
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Search Jobs</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Job title, keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-border/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-sm font-medium">
                      Location
                    </Label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger id="location" className="border-border/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((loc: string) => (
                          <SelectItem key={loc} value={loc}>
                            {loc === "all" ? "All Locations" : loc}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Results</Label>
                    <div className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg border border-border/50">
                      <Filter className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{filteredJobs.length} jobs found</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Job Listings */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Job List */}
              <div className="lg:col-span-2 space-y-4">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                    <Card
                      key={job.id}
                      className={`border-border/50 cursor-pointer hover:shadow-md transition-all ${
                        selectedJob?.id === job.id ? "ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setSelectedJob(job)}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">
                              {job.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {job.department}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSaveJob(job.id);
                            }}
                          >
                            <Heart
                              className={`h-4 w-4 ${
                                savedJobs.includes(job.id)
                                  ? "fill-destructive text-destructive"
                                  : "text-muted-foreground"
                              }`}
                            />
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </div>
                          {job.salary && (
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {job.requiredSkills.slice(0, 3).map((skill, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {job.requiredSkills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{job.requiredSkills.length - 3}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="border-border/50">
                    <CardContent className="pt-6">
                      <p className="text-center text-muted-foreground py-8">
                        No jobs found matching your criteria
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Job Details */}
              <div className="lg:col-span-1">
                {selectedJob ? (
                  <Card className="border-border/50 sticky top-24">
                    <CardHeader>
                      <CardTitle className="text-xl">{selectedJob.title}</CardTitle>
                      <CardDescription>{selectedJob.department}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Location
                        </p>
                        <p className="text-sm text-foreground">{selectedJob.location}</p>
                      </div>

                      {selectedJob.salary && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                            Salary
                          </p>
                          <p className="text-sm text-foreground">
                            ${selectedJob.salary.min.toLocaleString()} - $
                            {selectedJob.salary.max.toLocaleString()}
                          </p>
                        </div>
                      )}

                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Required Skills
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {selectedJob.requiredSkills.map((skill, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-border/50 pt-4">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Description
                        </p>
                        <p className="text-sm text-foreground leading-relaxed">
                          {selectedJob.description}
                        </p>
                      </div>

                      <div className="flex gap-2 pt-4 border-t border-border/50">
                        <Button
                          onClick={() => {
                            setIsApplyDialogOpen(true);
                          }}
                          disabled={appliedJobs.includes(selectedJob.id)}
                          className="flex-1 bg-primary hover:bg-primary/90"
                        >
                          {appliedJobs.includes(selectedJob.id) ? "Applied" : "Apply Now"}
                        </Button>
                        <Button size="sm" variant="outline" className="w-10 p-0">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="border-border/50">
                    <CardContent className="pt-6">
                      <p className="text-center text-muted-foreground py-8">
                        Select a job to view details
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-4">
            {applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((app) => (
                  <Card key={app.id} className="border-border/50">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-1">
                            {app.title}
                          </h3>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {app.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Applied: {app.appliedDate}
                            </div>
                          </div>
                        </div>
                        <Badge
                          className={
                            app.status === "reviewing"
                              ? "bg-blue-100 text-blue-700 border-blue-200"
                              : "bg-amber-100 text-amber-700 border-amber-200"
                          }
                        >
                          {app.status === "reviewing" ? "Under Review" : "Pending"}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground py-8">
                    You haven't applied to any jobs yet
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Saved Jobs Tab */}
          <TabsContent value="saved" className="space-y-4">
            {savedJobs.length > 0 ? (
              <div className="space-y-4">
                {mockJobs
                  .filter((j) => savedJobs.includes(j.id))
                  .map((job) => (
                    <Card key={job.id} className="border-border/50">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-1">
                              {job.title}
                            </h3>
                            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {job.location}
                              </div>
                              {job.salary && (
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4" />
                                  ${job.salary.min.toLocaleString()} - $
                                  {job.salary.max.toLocaleString()}
                                </div>
                              )}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleSaveJob(job.id)}
                            className="bg-primary hover:bg-primary/90"
                          >
                            Apply
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            ) : (
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground py-8">
                    You haven't saved any jobs yet
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Apply Dialog */}
      <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply to {selectedJob?.title}</DialogTitle>
            <DialogDescription>
              Confirm your application for this position
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
              <p className="text-sm text-foreground mb-2">
                <span className="font-semibold">Position:</span> {selectedJob?.title}
              </p>
              <p className="text-sm text-foreground">
                <span className="font-semibold">Location:</span> {selectedJob?.location}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                By applying, you confirm that your information will be shared with the recruiter
                for this position.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleApply}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                Confirm Application
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsApplyDialogOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
