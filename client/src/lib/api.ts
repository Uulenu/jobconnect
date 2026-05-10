/**
 * JobConnect API Utility Layer
 * 
 * This file contains all API calls and data fetching logic.
 * Currently uses mock data, but structure supports easy migration to real backend.
 * 
 * Design Philosophy: Modern Professional
 * - Centralized API calls for maintainability
 * - Consistent error handling
 * - Type-safe responses
 * - Mock data for development
 */

import {
  APIResponse,
  Candidate,
  CandidateWithScore,
  Job,
  AIResult,
  CVUpload,
  ScoringRequest,
  UploadFormData,
} from "./types";
import {
  getCandidatesWithScores,
  getJobById as getJobByIdFromMock,
  getCandidateById,
  getAIResultByCandidate,
  mockJobs,
  mockCandidates,
  mockCVUploads,
  mockAIResults,
} from "./mockData";

/**
 * Simulates network delay for realistic behavior
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Get all jobs
 */
export async function getJobs(): Promise<APIResponse<Job[]>> {
  await delay(300);
  return {
    success: true,
    data: mockJobs,
  };
}

/**
 * Get a specific job by ID
 */
export async function getJobById(jobId: string): Promise<APIResponse<Job>> {
  await delay(200);
  const job = getJobByIdFromMock(jobId);

  if (!job) {
    return {
      success: false,
      error: "Job not found",
    };
  }

  return {
    success: true,
    data: job,
  };
}

/**
 * Get candidates for a specific job with their AI scores
 */
export async function getCandidatesForJob(
  jobId: string
): Promise<APIResponse<CandidateWithScore[]>> {
  await delay(400);

  const candidates = getCandidatesWithScores(jobId);

  if (candidates.length === 0) {
    return {
      success: true,
      data: [],
      message: "No candidates found for this job",
    };
  }

  return {
    success: true,
    data: candidates,
  };
}

/**
 * Get a specific candidate with their AI score
 */
export async function getCandidateWithScore(
  candidateId: string
): Promise<APIResponse<CandidateWithScore>> {
  await delay(250);

  const candidate = getCandidateById(candidateId);
  if (!candidate) {
    return {
      success: false,
      error: "Candidate not found",
    };
  }

  const cvUpload = mockCVUploads.find((cv) => cv.candidateId === candidateId);
  const aiResult = getAIResultByCandidate(candidateId);

  return {
    success: true,
    data: {
      ...candidate,
      cvUpload,
      aiResult,
    },
  };
}

/**
 * Upload a CV and create a candidate
 */
export async function uploadCV(
  formData: UploadFormData
): Promise<APIResponse<{ candidateId: string; cvUploadId: string }>> {
  await delay(800);

  // In production, this would send multipart/form-data to the backend
  // For now, we simulate successful upload
  const candidateId = `cand-${Date.now()}`;
  const cvUploadId = `cv-${Date.now()}`;

  return {
    success: true,
    data: {
      candidateId,
      cvUploadId,
    },
    message: "CV uploaded successfully",
  };
}

/**
 * Trigger AI scoring for a candidate-job pair
 */
export async function triggerScoring(
  request: ScoringRequest
): Promise<APIResponse<AIResult>> {
  await delay(2000); // Simulate AI processing time

  // In production, this would call the backend scoring endpoint
  // For now, we simulate a successful score
  const mockResult: AIResult = {
    id: `ai-${Date.now()}`,
    cvUploadId: request.cvUploadId,
    jobId: request.jobId,
    candidateId: "cand-new",
    matchScore: Math.floor(Math.random() * 40) + 60, // 60-100
    strengths: [
      "Strong technical skills",
      "Good communication",
      "Relevant experience",
    ],
    weaknesses: ["Limited leadership experience"],
    summary:
      "This is a simulated AI analysis. In production, this would be powered by OpenAI.",
    tokensUsed: 1200,
    analyzedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    data: mockResult,
    message: "Scoring completed successfully",
  };
}

/**
 * Get AI result for a candidate
 */
export async function getAIResult(
  candidateId: string
): Promise<APIResponse<AIResult>> {
  await delay(200);

  const aiResult = getAIResultByCandidate(candidateId);

  if (!aiResult) {
    return {
      success: false,
      error: "No AI analysis found for this candidate",
    };
  }

  return {
    success: true,
    data: aiResult,
  };
}

/**
 * Update candidate status
 */
export async function updateCandidateStatus(
  candidateId: string,
  status: Candidate["status"]
): Promise<APIResponse<Candidate>> {
  await delay(300);

  const candidate = getCandidateById(candidateId);

  if (!candidate) {
    return {
      success: false,
      error: "Candidate not found",
    };
  }

  const updated: Candidate = {
    ...candidate,
    status,
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    data: updated,
    message: `Candidate status updated to ${status}`,
  };
}

/**
 * Search candidates by name or email
 */
export async function searchCandidates(
  query: string,
  jobId?: string
): Promise<APIResponse<CandidateWithScore[]>> {
  await delay(300);

  let candidates = mockCandidates;

  if (jobId) {
    candidates = candidates.filter((c) => c.jobId === jobId);
  }

  const filtered = candidates.filter(
    (c) =>
      c.firstName.toLowerCase().includes(query.toLowerCase()) ||
      c.lastName.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
  );

  const withScores = filtered.map((candidate) => {
    const cvUpload = mockCVUploads.find((cv) => cv.candidateId === candidate.id);
    const aiResult = getAIResultByCandidate(candidate.id);

    return {
      ...candidate,
      cvUpload,
      aiResult,
    };
  });

  return {
    success: true,
    data: withScores,
  };
}

/**
 * Get dashboard statistics
 */
export async function getDashboardStats(jobId: string): Promise<
  APIResponse<{
    totalCandidates: number;
    averageScore: number;
    topCandidates: CandidateWithScore[];
  }>
> {
  await delay(500);

  const candidates = getCandidatesWithScores(jobId);
  const scores = candidates
    .map((c) => c.aiResult?.matchScore ?? 0)
    .filter((s) => s > 0);

  const averageScore =
    scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b) / scores.length) : 0;

  return {
    success: true,
    data: {
      totalCandidates: candidates.length,
      averageScore,
      topCandidates: candidates.slice(0, 3),
    },
  };
}
