/**
 * JobConnect Mock Data
 * 
 * This file contains realistic mock data for development and demonstration.
 * In production, this would be replaced with actual API calls to the backend.
 * 
 * Design Philosophy: Modern Professional
 * - Realistic job descriptions and candidate profiles
 * - Varied match scores to demonstrate UI states
 * - Complete data structures matching TypeScript types
 */

import {
  User,
  Job,
  Candidate,
  CVUpload,
  AIResult,
  CandidateWithScore,
} from "./types";

/**
 * Mock Users
 */
export const mockUsers: User[] = [
  {
    id: "user-001",
    email: "sarah.chen@techcorp.com",
    name: "Sarah Chen",
    role: "recruiter",
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2025-01-15T10:00:00Z",
  },
  {
    id: "user-002",
    email: "admin@techcorp.com",
    name: "Admin User",
    role: "admin",
    createdAt: "2025-01-01T08:00:00Z",
    updatedAt: "2025-01-01T08:00:00Z",
  },
];

/**
 * Mock Jobs
 */
export const mockJobs: Job[] = [
  {
    id: "job-001",
    title: "Senior Full-Stack Engineer",
    description:
      "We are looking for an experienced Full-Stack Engineer to join our growing team. You will work on building scalable web applications using modern technologies. Requirements: 5+ years experience with React, Node.js, and PostgreSQL. Experience with TypeScript, Docker, and AWS is a plus.",
    department: "Engineering",
    location: "San Francisco, CA",
    salary: {
      min: 150000,
      max: 200000,
      currency: "USD",
    },
    requiredSkills: [
      "React",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "AWS",
      "Docker",
    ],
    createdBy: "user-001",
    createdAt: "2025-02-01T09:00:00Z",
    updatedAt: "2025-02-01T09:00:00Z",
  },
  {
    id: "job-002",
    title: "Product Manager",
    description:
      "Join our product team to lead the vision and strategy for our core platform. You will work closely with engineering, design, and marketing teams. Requirements: 3+ years PM experience, strong analytical skills, experience with SaaS products.",
    department: "Product",
    location: "New York, NY",
    salary: {
      min: 120000,
      max: 160000,
      currency: "USD",
    },
    requiredSkills: [
      "Product Strategy",
      "Analytics",
      "SaaS",
      "User Research",
      "Roadmapping",
    ],
    createdBy: "user-001",
    createdAt: "2025-02-05T10:30:00Z",
    updatedAt: "2025-02-05T10:30:00Z",
  },
  {
    id: "job-003",
    title: "UX/UI Designer",
    description:
      "We are seeking a talented UX/UI Designer to create beautiful and intuitive user experiences. You will collaborate with product and engineering teams. Requirements: 4+ years design experience, proficiency in Figma, strong portfolio.",
    department: "Design",
    location: "Remote",
    salary: {
      min: 100000,
      max: 140000,
      currency: "USD",
    },
    requiredSkills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    createdBy: "user-001",
    createdAt: "2025-02-10T14:00:00Z",
    updatedAt: "2025-02-10T14:00:00Z",
  },
];

/**
 * Mock Candidates
 */
export const mockCandidates: Candidate[] = [
  {
    id: "cand-001",
    firstName: "Alex",
    lastName: "Rodriguez",
    email: "alex.rodriguez@email.com",
    phone: "+1-555-0101",
    jobId: "job-001",
    status: "reviewed",
    createdAt: "2025-02-15T08:30:00Z",
    updatedAt: "2025-02-15T08:30:00Z",
  },
  {
    id: "cand-002",
    firstName: "Jordan",
    lastName: "Kim",
    email: "jordan.kim@email.com",
    phone: "+1-555-0102",
    jobId: "job-001",
    status: "new",
    createdAt: "2025-02-16T09:15:00Z",
    updatedAt: "2025-02-16T09:15:00Z",
  },
  {
    id: "cand-003",
    firstName: "Casey",
    lastName: "Thompson",
    email: "casey.thompson@email.com",
    phone: "+1-555-0103",
    jobId: "job-001",
    status: "shortlisted",
    createdAt: "2025-02-17T10:45:00Z",
    updatedAt: "2025-02-17T10:45:00Z",
  },
  {
    id: "cand-004",
    firstName: "Morgan",
    lastName: "Lee",
    email: "morgan.lee@email.com",
    phone: "+1-555-0104",
    jobId: "job-002",
    status: "reviewed",
    createdAt: "2025-02-18T11:20:00Z",
    updatedAt: "2025-02-18T11:20:00Z",
  },
  {
    id: "cand-005",
    firstName: "Taylor",
    lastName: "Martinez",
    email: "taylor.martinez@email.com",
    phone: "+1-555-0105",
    jobId: "job-003",
    status: "new",
    createdAt: "2025-02-19T13:00:00Z",
    updatedAt: "2025-02-19T13:00:00Z",
  },
];

/**
 * Mock CV Uploads
 */
export const mockCVUploads: CVUpload[] = [
  {
    id: "cv-001",
    candidateId: "cand-001",
    jobId: "job-001",
    fileName: "alex_rodriguez_resume.pdf",
    filePath: "/uploads/cv-001.pdf",
    fileSize: 245000,
    mimeType: "application/pdf",
    uploadedAt: "2025-02-15T08:35:00Z",
    createdAt: "2025-02-15T08:35:00Z",
    updatedAt: "2025-02-15T08:35:00Z",
  },
  {
    id: "cv-002",
    candidateId: "cand-002",
    jobId: "job-001",
    fileName: "jordan_kim_cv.pdf",
    filePath: "/uploads/cv-002.pdf",
    fileSize: 198000,
    mimeType: "application/pdf",
    uploadedAt: "2025-02-16T09:20:00Z",
    createdAt: "2025-02-16T09:20:00Z",
    updatedAt: "2025-02-16T09:20:00Z",
  },
  {
    id: "cv-003",
    candidateId: "cand-003",
    jobId: "job-001",
    fileName: "casey_thompson_resume.pdf",
    filePath: "/uploads/cv-003.pdf",
    fileSize: 267000,
    mimeType: "application/pdf",
    uploadedAt: "2025-02-17T10:50:00Z",
    createdAt: "2025-02-17T10:50:00Z",
    updatedAt: "2025-02-17T10:50:00Z",
  },
  {
    id: "cv-004",
    candidateId: "cand-004",
    jobId: "job-002",
    fileName: "morgan_lee_cv.pdf",
    filePath: "/uploads/cv-004.pdf",
    fileSize: 156000,
    mimeType: "application/pdf",
    uploadedAt: "2025-02-18T11:25:00Z",
    createdAt: "2025-02-18T11:25:00Z",
    updatedAt: "2025-02-18T11:25:00Z",
  },
  {
    id: "cv-005",
    candidateId: "cand-005",
    jobId: "job-003",
    fileName: "taylor_martinez_portfolio.pdf",
    filePath: "/uploads/cv-005.pdf",
    fileSize: 512000,
    mimeType: "application/pdf",
    uploadedAt: "2025-02-19T13:05:00Z",
    createdAt: "2025-02-19T13:05:00Z",
    updatedAt: "2025-02-19T13:05:00Z",
  },
];

/**
 * Mock AI Results
 */
export const mockAIResults: AIResult[] = [
  {
    id: "ai-001",
    cvUploadId: "cv-001",
    jobId: "job-001",
    candidateId: "cand-001",
    matchScore: 92,
    strengths: [
      "Extensive React and Node.js experience",
      "Strong TypeScript proficiency",
      "AWS architecture knowledge",
      "Proven track record with PostgreSQL optimization",
    ],
    weaknesses: [
      "Limited Docker containerization experience",
      "No mentioned Kubernetes experience",
    ],
    summary:
      "Alex Rodriguez is an excellent match for the Senior Full-Stack Engineer role. With 7 years of full-stack development experience and deep expertise in React, Node.js, and TypeScript, Alex demonstrates strong alignment with core requirements. AWS experience and PostgreSQL optimization skills are significant assets. Minor gaps in containerization could be addressed through onboarding.",
    tokensUsed: 1250,
    analyzedAt: "2025-02-15T08:40:00Z",
    createdAt: "2025-02-15T08:40:00Z",
    updatedAt: "2025-02-15T08:40:00Z",
  },
  {
    id: "ai-002",
    cvUploadId: "cv-002",
    jobId: "job-001",
    candidateId: "cand-002",
    matchScore: 68,
    strengths: [
      "Solid React fundamentals",
      "Good Node.js experience",
      "Familiar with TypeScript",
    ],
    weaknesses: [
      "Only 3 years of full-stack experience (need 5+)",
      "Limited AWS exposure",
      "No PostgreSQL experience mentioned",
      "Docker knowledge unclear",
    ],
    summary:
      "Jordan Kim shows moderate potential for the Senior Full-Stack Engineer position. While demonstrating solid React and Node.js skills with TypeScript knowledge, Jordan falls short on the 5+ years requirement with only 3 years of experience. AWS and PostgreSQL expertise are notably absent, which are important for this role. Could be considered for a mid-level position or with additional mentoring.",
    tokensUsed: 1180,
    analyzedAt: "2025-02-16T09:25:00Z",
    createdAt: "2025-02-16T09:25:00Z",
    updatedAt: "2025-02-16T09:25:00Z",
  },
  {
    id: "ai-003",
    cvUploadId: "cv-003",
    jobId: "job-001",
    candidateId: "cand-003",
    matchScore: 85,
    strengths: [
      "6 years of full-stack development",
      "Expert-level React and Node.js",
      "Strong TypeScript and PostgreSQL skills",
      "Docker and containerization experience",
    ],
    weaknesses: [
      "AWS experience limited to basic EC2 usage",
      "No serverless architecture experience",
    ],
    summary:
      "Casey Thompson is a strong candidate for the Senior Full-Stack Engineer role. With 6 years of relevant experience and expertise across React, Node.js, TypeScript, PostgreSQL, and Docker, Casey meets most core requirements. AWS knowledge is present but could be deeper. Overall, Casey represents a solid fit with room for growth in cloud architecture.",
    tokensUsed: 1320,
    analyzedAt: "2025-02-17T10:55:00Z",
    createdAt: "2025-02-17T10:55:00Z",
    updatedAt: "2025-02-17T10:55:00Z",
  },
  {
    id: "ai-004",
    cvUploadId: "cv-004",
    jobId: "job-002",
    candidateId: "cand-004",
    matchScore: 78,
    strengths: [
      "4 years of product management experience",
      "Strong data analytics background",
      "SaaS product experience",
      "User research and customer empathy",
    ],
    weaknesses: [
      "Limited roadmapping experience",
      "No B2B product experience mentioned",
    ],
    summary:
      "Morgan Lee is a good fit for the Product Manager role. With 4 years of PM experience in SaaS environments and strong analytical skills, Morgan aligns well with the position. User research capabilities and customer-centric approach are valuable. Experience with B2B product strategy could strengthen the candidacy further.",
    tokensUsed: 1100,
    analyzedAt: "2025-02-18T11:30:00Z",
    createdAt: "2025-02-18T11:30:00Z",
    updatedAt: "2025-02-18T11:30:00Z",
  },
  {
    id: "ai-005",
    cvUploadId: "cv-005",
    jobId: "job-003",
    candidateId: "cand-005",
    matchScore: 88,
    strengths: [
      "5 years of UX/UI design experience",
      "Expert Figma proficiency",
      "Strong portfolio with diverse projects",
      "User research and usability testing background",
    ],
    weaknesses: ["Limited interaction design experience"],
    summary:
      "Taylor Martinez is an excellent match for the UX/UI Designer position. With 5 years of design experience, expert-level Figma skills, and a strong portfolio showcasing diverse work, Taylor demonstrates clear alignment with the role. User research background adds significant value. This candidate is highly recommended for interview.",
    tokensUsed: 980,
    analyzedAt: "2025-02-19T13:10:00Z",
    createdAt: "2025-02-19T13:10:00Z",
    updatedAt: "2025-02-19T13:10:00Z",
  },
];

/**
 * Helper function to get candidates with scores for a specific job
 */
export function getCandidatesWithScores(
  jobId: string
): CandidateWithScore[] {
  return mockCandidates
    .filter((c) => c.jobId === jobId)
    .map((candidate) => {
      const cvUpload = mockCVUploads.find((cv) => cv.candidateId === candidate.id);
      const aiResult = mockAIResults.find((ai) => ai.candidateId === candidate.id);

      return {
        ...candidate,
        cvUpload,
        aiResult,
      };
    })
    .sort((a, b) => (b.aiResult?.matchScore ?? 0) - (a.aiResult?.matchScore ?? 0));
}

/**
 * Helper function to get a job by ID
 */
export function getJobById(jobId: string): Job | undefined {
  return mockJobs.find((j) => j.id === jobId);
}

/**
 * Helper function to get a candidate by ID
 */
export function getCandidateById(candidateId: string): Candidate | undefined {
  return mockCandidates.find((c) => c.id === candidateId);
}

/**
 * Helper function to get AI result by candidate ID
 */
export function getAIResultByCandidate(
  candidateId: string
): AIResult | undefined {
  return mockAIResults.find((ai) => ai.candidateId === candidateId);
}
