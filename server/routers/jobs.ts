import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getApplications,
  createApplication,
  updateApplication,
} from "../db";
import { nanoid } from "nanoid";

export const jobsRouter = router({
  // Get all jobs with optional filters
  list: publicProcedure
    .input(
      z.object({
        location: z.string().optional(),
        status: z.string().optional(),
        search: z.string().optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      return getJobs(input);
    }),

  // Get a single job by ID
  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getJobById(input);
    }),

  // Create a new job (recruiter only)
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        department: z.string().min(1),
        location: z.string().min(1),
        salaryMin: z.number().optional(),
        salaryMax: z.number().optional(),
        salaryCurrency: z.string().default("USD"),
        requiredSkills: z.array(z.string()),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const jobId = `job-${nanoid()}`;
      return createJob({
        id: jobId,
        ...input,
        status: "active",
        createdBy: ctx.user.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }),

  // Update a job
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().optional(),
        description: z.string().optional(),
        department: z.string().optional(),
        location: z.string().optional(),
        salaryMin: z.number().optional(),
        salaryMax: z.number().optional(),
        status: z.enum(["active", "draft", "closed"]).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...updates } = input;
      return updateJob(id, {
        ...updates,
        updatedAt: new Date(),
      });
    }),

  // Delete a job
  delete: protectedProcedure
    .input(z.string())
    .mutation(async ({ input }) => {
      await deleteJob(input);
      return { success: true };
    }),

  // Get applications for a job
  getApplications: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getApplications({ jobId: input });
    }),

  // Apply to a job
  submitApplication: protectedProcedure
    .input(
      z.object({
        jobId: z.string(),
        candidateId: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const applicationId = `app-${nanoid()}`;
      return createApplication({
        id: applicationId,
        jobId: input.jobId,
        candidateId: input.candidateId,
        status: "pending",
        appliedAt: new Date(),
        updatedAt: new Date(),
      });
    }),

  // Update application status
  updateApplicationStatus: protectedProcedure
    .input(
      z.object({
        applicationId: z.string(),
        status: z.enum(["pending", "reviewing", "accepted", "rejected"]),
      })
    )
    .mutation(async ({ input }) => {
      return updateApplication(input.applicationId, {
        status: input.status,
        updatedAt: new Date(),
      });
    }),
});
