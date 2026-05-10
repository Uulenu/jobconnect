/**
 * JobConnect TypeScript Type Definitions
 * 
 * This file defines all domain models and API response shapes used throughout
 * the application. Ensures type safety across components and API calls.
 * 
 * Design Philosophy: Modern Professional
 * - Clean, minimal type definitions
 * - Consistent naming conventions
 * - Clear separation of concerns
 */

/**
 * User represents a recruiter or admin who logs into the platform
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: "recruiter" | "admin";
  createdAt: string;
  updatedAt: string;
}

/**
 * Job represents a job posting created by a recruiter
 */
export interface Job {
  id: string;
  title: string;
  description: string;
  department: string;
  location: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  requiredSkills: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Candidate represents a person who has applied for a job
 */
export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  jobId: string;
  status: "new" | "reviewed" | "shortlisted" | "rejected" | "hired";
  createdAt: string;
  updatedAt: string;
}

/**
 * CVUpload represents uploaded CV file metadata
 */
export interface CVUpload {
  id: string;
  candidateId: string;
  jobId: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * AIResult represents the AI analysis output for a candidate-job match
 */
export interface AIResult {
  id: string;
  cvUploadId: string;
  jobId: string;
  candidateId: string;
  matchScore: number; // 0-100
  strengths: string[];
  weaknesses: string[];
  summary: string;
  tokensUsed: number;
  analyzedAt: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * CandidateWithScore combines candidate data with their AI analysis
 */
export interface CandidateWithScore extends Candidate {
  aiResult?: AIResult;
  cvUpload?: CVUpload;
}

/**
 * API Response wrapper for consistent response shapes
 */
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> extends APIResponse<T[]> {
  pagination: PaginationMeta;
}

/**
 * Upload form submission data
 */
export interface UploadFormData {
  jobId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  cvFile: File;
}

/**
 * Scoring request payload
 */
export interface ScoringRequest {
  cvUploadId: string;
  jobId: string;
}

/**
 * Match score badge variants based on score ranges
 */
export type ScoreBadgeVariant = "excellent" | "good" | "fair" | "poor";

/**
 * Helper function to determine badge variant from score
 */
export function getScoreBadgeVariant(score: number): ScoreBadgeVariant {
  if (score >= 80) return "excellent";
  if (score >= 60) return "good";
  if (score >= 40) return "fair";
  return "poor";
}

/**
 * Helper function to get badge color class
 */
export function getScoreBadgeColor(variant: ScoreBadgeVariant): string {
  const colors: Record<ScoreBadgeVariant, string> = {
    excellent: "bg-emerald-100 text-emerald-800 border-emerald-300",
    good: "bg-blue-100 text-blue-800 border-blue-300",
    fair: "bg-amber-100 text-amber-800 border-amber-300",
    poor: "bg-red-100 text-red-800 border-red-300",
  };
  return colors[variant];
}
