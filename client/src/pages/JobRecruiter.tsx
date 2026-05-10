/**
 * Job Recruiter Page
 * 
 * Interface for recruiters to:
 * - Post new job openings
 * - Manage existing job postings
 * - View applications and candidates
 * - Track hiring pipeline
 * 
 * Design Philosophy: Modern Professional
 * - Clear job posting workflow
 * - Quick access to job management
 * - Application tracking and analytics
 */

import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Plus,
  ArrowLeft,
  Users,
  TrendingUp,
  Eye,
  Edit2,
  Trash2,
  Search,
  MapPin,
  DollarSign,
} from "lucide-react";
import { mockJobs } from "@/lib/mockData";

export default function JobRecruiter() {
  const [, navigate] = useLocation();
  const [jobs, setJobs] = useState(mockJobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    skills: "",
  });

  const stats = [
    {
      label: "Active Jobs",
      value: jobs.length,
      icon: Briefcase,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Applications",
      value: "127",
      icon: Users,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Avg. Match Score",
      value: "78%",
      icon: TrendingUp,
      color: "bg-purple-50 text-purple-700",
    },
  ];

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddJob = () => {
    if (formData.title && formData.description && formData.location) {
      const newJob = {
        id: `job-${Date.now()}`,
        title: formData.title,
        description: formData.description,
        department: "Engineering",
        location: formData.location,
        salary: formData.salary
          ? {
              min: parseInt(formData.salary.split("-")[0]) || 0,
              max: parseInt(formData.salary.split("-")[1]) || 0,
              currency: "USD",
            }
          : undefined,
        requiredSkills: formData.skills
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s),
        createdBy: "user-001",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setJobs([newJob, ...jobs]);
      setFormData({
        title: "",
        description: "",
        location: "",
        salary: "",
        skills: "",
      });
      setIsDialogOpen(false);
    }
  };

  const handleDeleteJob = (jobId: string) => {
    setJobs(jobs.filter((j) => j.id !== jobId));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Job Recruiter</h1>
              <p className="text-muted-foreground mt-1">
                Post jobs, manage applications, and track your hiring pipeline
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
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Jobs Section */}
        <Tabs defaultValue="active" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="active">Active Jobs</TabsTrigger>
              <TabsTrigger value="draft">Drafts</TabsTrigger>
              <TabsTrigger value="closed">Closed</TabsTrigger>
            </TabsList>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Post New Job
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Post a New Job</DialogTitle>
                  <DialogDescription>
                    Fill in the job details to create a new job posting
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title" className="text-sm font-medium">
                      Job Title *
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Senior Full-Stack Engineer"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="border-border/50 mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-sm font-medium">
                      Job Description *
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the role, responsibilities, and requirements..."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="border-border/50 mt-1 min-h-32"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="location" className="text-sm font-medium">
                        Location *
                      </Label>
                      <Input
                        id="location"
                        placeholder="e.g., San Francisco, CA"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        className="border-border/50 mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="salary" className="text-sm font-medium">
                        Salary Range
                      </Label>
                      <Input
                        id="salary"
                        placeholder="e.g., 150000-200000"
                        value={formData.salary}
                        onChange={(e) =>
                          setFormData({ ...formData, salary: e.target.value })
                        }
                        className="border-border/50 mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="skills" className="text-sm font-medium">
                      Required Skills (comma-separated)
                    </Label>
                    <Input
                      id="skills"
                      placeholder="e.g., React, Node.js, TypeScript"
                      value={formData.skills}
                      onChange={(e) =>
                        setFormData({ ...formData, skills: e.target.value })
                      }
                      className="border-border/50 mt-1"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={handleAddJob}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      Post Job
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Active Jobs Tab */}
          <TabsContent value="active" className="space-y-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-border/50"
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredJobs.map((job) => (
                <Card key={job.id} className="border-border/50 hover:shadow-md transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">
                            {job.title}
                          </h3>
                          <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                            Active
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {job.description.substring(0, 120)}...
                        </p>

                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </div>
                          {job.salary && (
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <DollarSign className="h-4 w-4" />
                              ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            12 applications
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-3">
                          {job.requiredSkills.slice(0, 4).map((skill, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                          {job.requiredSkills.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{job.requiredSkills.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2 flex-shrink-0">
                        <Button size="sm" variant="ghost" className="h-9 w-9 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-9 w-9 p-0">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-9 w-9 p-0 text-destructive hover:text-destructive"
                          onClick={() => handleDeleteJob(job.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Draft Tab */}
          <TabsContent value="draft">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground py-8">
                  No draft jobs yet
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Closed Tab */}
          <TabsContent value="closed">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground py-8">
                  No closed jobs yet
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
