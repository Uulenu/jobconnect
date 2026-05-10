/**
 * Admin Panel Page
 * 
 * System administration interface for managing:
 * - Overall platform statistics and analytics
 * - User management (recruiters, job seekers)
 * - Job postings oversight
 * - Platform settings and configuration
 * 
 * Design Philosophy: Modern Professional
 * - Data-focused layout with key metrics
 * - Clear administrative controls
 * - Comprehensive overview of platform activity
 */

import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Users,
  Briefcase,
  TrendingUp,
  Settings,
  ArrowLeft,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { mockJobs, mockCandidates, mockUsers } from "@/lib/mockData";

export default function AdminPanel() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    {
      icon: Users,
      label: "Total Users",
      value: mockUsers.length + 150,
      change: "+12%",
      color: "bg-blue-50 text-blue-700",
    },
    {
      icon: Briefcase,
      label: "Active Jobs",
      value: mockJobs.length,
      change: "+5%",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      icon: Users,
      label: "Total Candidates",
      value: mockCandidates.length + 1200,
      change: "+28%",
      color: "bg-purple-50 text-purple-700",
    },
    {
      icon: TrendingUp,
      label: "Avg Match Score",
      value: "78%",
      change: "+3%",
      color: "bg-amber-50 text-amber-700",
    },
  ];

  const recentUsers = [
    { id: "user-001", name: "Sarah Chen", email: "sarah.chen@techcorp.com", role: "Recruiter", status: "active", joinedDate: "2025-02-15" },
    { id: "user-002", name: "John Smith", email: "john.smith@company.com", role: "Job Seeker", status: "active", joinedDate: "2025-02-18" },
    { id: "user-003", name: "Emily Johnson", email: "emily.j@startup.com", role: "Recruiter", status: "inactive", joinedDate: "2025-02-10" },
    { id: "user-004", name: "Michael Brown", email: "m.brown@email.com", role: "Job Seeker", status: "active", joinedDate: "2025-02-20" },
  ];

  const recentJobs = [
    { id: "job-001", title: "Senior Full-Stack Engineer", company: "TechCorp", posted: "2025-02-01", applications: 24, status: "active" },
    { id: "job-002", title: "Product Manager", company: "StartupXYZ", posted: "2025-02-05", applications: 18, status: "active" },
    { id: "job-003", title: "UX/UI Designer", company: "Enterprise Co", posted: "2025-02-10", applications: 12, status: "active" },
    { id: "job-004", title: "Data Scientist", company: "TechCorp", posted: "2025-02-12", applications: 8, status: "pending" },
  ];

  const filteredUsers = recentUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredJobs = recentJobs.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
              <p className="text-muted-foreground mt-1">
                Manage platform, users, and job postings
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
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-600">{stat.change}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Tabs Section */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <Briefcase className="h-4 w-4" />
              <span className="hidden sm:inline">Jobs</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Activity Chart */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Platform Activity</CardTitle>
                  <CardDescription>Last 7 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { day: "Monday", applications: 45, hires: 3 },
                      { day: "Tuesday", applications: 52, hires: 4 },
                      { day: "Wednesday", applications: 48, hires: 2 },
                      { day: "Thursday", applications: 61, hires: 5 },
                      { day: "Friday", applications: 55, hires: 3 },
                      { day: "Saturday", applications: 38, hires: 1 },
                      { day: "Sunday", applications: 42, hires: 2 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground w-20">{item.day}</span>
                        <div className="flex-1 mx-4">
                          <div className="flex gap-1">
                            <div
                              className="h-2 bg-primary rounded-full"
                              style={{ width: `${(item.applications / 61) * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm font-medium text-foreground">{item.applications}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* System Health */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                  <CardDescription>Platform status</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "API Server", status: "operational", uptime: "99.9%" },
                    { name: "Database", status: "operational", uptime: "99.8%" },
                    { name: "AI Service", status: "operational", uptime: "99.7%" },
                    { name: "File Storage", status: "operational", uptime: "99.9%" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/50">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.uptime} uptime</p>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage platform users</CardDescription>
                  </div>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-border/50"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border/50">
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((user) => (
                        <TableRow key={user.id} className="border-border/50">
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell className="text-muted-foreground">{user.email}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="capitalize">
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                user.status === "active"
                                  ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                                  : "bg-gray-100 text-gray-700 border-gray-200"
                              }
                            >
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">{user.joinedDate}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Job Postings</CardTitle>
                    <CardDescription>Manage all job listings</CardDescription>
                  </div>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search jobs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-border/50"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border/50">
                        <TableHead>Job Title</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Posted</TableHead>
                        <TableHead>Applications</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredJobs.map((job) => (
                        <TableRow key={job.id} className="border-border/50">
                          <TableCell className="font-medium">{job.title}</TableCell>
                          <TableCell className="text-muted-foreground">{job.company}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{job.posted}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{job.applications}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                job.status === "active"
                                  ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                                  : "bg-amber-100 text-amber-700 border-amber-200"
                              }
                            >
                              {job.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
