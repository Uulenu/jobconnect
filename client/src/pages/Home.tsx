/**
 * Home Page
 * 
 * Landing page for JobConnect platform featuring:
 * - Hero section with value proposition
 * - Feature highlights
 * - Call-to-action buttons
 * - Navigation to key sections
 * 
 * Design Philosophy: Modern Professional
 * - Asymmetric layout with visual interest
 * - Clear value proposition
 * - Smooth animations and transitions
 * - Professional color palette
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Upload,
  Zap,
  TrendingUp,
  Users,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Briefcase,
} from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  const { user, loading, isAuthenticated, logout } = useAuth();

  const [, navigate] = useLocation();

  const features = [
    {
      icon: Upload,
      title: "Easy CV Upload",
      description:
        "Candidates can quickly upload their CVs in PDF format. Simple, intuitive interface for seamless submissions.",
    },
    {
      icon: Zap,
      title: "AI-Powered Analysis",
      description:
        "Our advanced AI analyzes CVs against job requirements, identifying key strengths and potential gaps.",
    },
    {
      icon: TrendingUp,
      title: "Match Scoring",
      description:
        "Get instant match scores (0-100%) to quickly identify the best candidates for your positions.",
    },
    {
      icon: Users,
      title: "Candidate Management",
      description:
        "Organize and track candidates through different stages: new, reviewed, shortlisted, hired.",
    },
    {
      icon: BarChart3,
      title: "Dashboard Analytics",
      description:
        "View comprehensive statistics and insights about your candidate pool and hiring pipeline.",
    },
    {
      icon: CheckCircle2,
      title: "Detailed Insights",
      description:
        "Get AI-generated summaries of candidate strengths, weaknesses, and fit for each position.",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Post a Job",
      description: "Create and publish job positions with required skills and qualifications.",
    },
    {
      number: "2",
      title: "Receive CVs",
      description: "Candidates upload their CVs through the simple upload interface.",
    },
    {
      number: "3",
      title: "AI Analysis",
      description: "Our AI automatically analyzes each CV against job requirements.",
    },
    {
      number: "4",
      title: "Review Results",
      description: "View ranked candidates with detailed match scores and insights.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">JobConnect</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <div className="flex gap-2">
              <Button
                onClick={() => navigate("/recruiter")}
                variant="outline"
                size="sm"
              >
                For Recruiters
              </Button>
              <Button
                onClick={() => navigate("/seeker")}
                size="sm"
              >
                For Job Seekers
              </Button>
            </div>
          </nav>
          <div className="md:hidden flex gap-2">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">{user?.name}</span>
                <Button
                  onClick={() => logout()}
                  size="sm"
                  variant="outline"
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                size="sm"
                className="gap-2"
              >
                Login
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                AI-Powered Recruitment Made Simple
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                JobConnect uses advanced AI to analyze CVs and identify the best candidates for your
                positions. Get instant match scores and detailed insights to make faster, better
                hiring decisions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={() => navigate("/recruiter")}
                size="lg"
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                <Briefcase className="h-5 w-5" />
                Post a Job
              </Button>
              <Button
                onClick={() => navigate("/seeker")}
                size="lg"
                variant="outline"
                className="gap-2"
              >
                <Users className="h-5 w-5" />
                Find Jobs
              </Button>
            </div>

            <div className="pt-4 space-y-2">
              <p className="text-sm text-muted-foreground font-medium">Trusted by recruiters:</p>
              <div className="flex gap-2">
                {["TechCorp", "StartupXYZ", "Enterprise Co"].map((company, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 bg-muted/50 text-muted-foreground rounded-full border border-border/50"
                  >
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl blur-3xl" />
            <Card className="relative border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="pt-8">
                <div className="space-y-4">
                  {[
                    { label: "Total Candidates", value: "1,247" },
                    { label: "Avg Match Score", value: "78%" },
                    { label: "Positions Open", value: "12" },
                    { label: "Hired This Month", value: "8" },
                  ].map((stat, idx) => (
                    <div key={idx} className="flex justify-between items-center pb-3 border-b border-border/30 last:border-0">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <span className="text-lg font-bold text-foreground">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-20 border-t border-border/50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Modern Recruiting
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to streamline your hiring process and find the perfect candidates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card
                key={idx}
                className="border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-200"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="container py-20 border-t border-border/50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How JobConnect Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple four-step process to find your ideal candidates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <Card className="border-border/50 h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                    <span className="text-lg font-bold text-primary">{step.number}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>

              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 translate-y-1/2">
                  <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20 border-t border-border/50">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20 p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Hiring?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start using JobConnect today and experience the power of AI-driven recruitment.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => navigate("/recruiter")}
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <Briefcase className="h-5 w-5" />
              Post a Job
            </Button>
            <Button
              onClick={() => navigate("/seeker")}
              size="lg"
              variant="outline"
              className="gap-2"
            >
              <Users className="h-5 w-5" />
              Find Jobs
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 py-8 mt-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">JobConnect</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered recruitment platform for modern hiring.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              &copy; 2025 JobConnect. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
