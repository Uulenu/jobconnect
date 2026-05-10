import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import {
  getCandidates,
  getCandidateById,
  createCandidate,
  updateCandidate,
  getApplications,
} from "../db";
import { nanoid } from "nanoid";

export const candidatesRouter = router({
  // Get all candidates with optional filters
  list: publicProcedure
    .input(
      z.object({
        status: z.string().optional(),
        search: z.string().optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      return getCandidates(input);
    }),

  // Get a single candidate by ID
  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getCandidateById(input);
    }),

  // Create a new candidate
  create: publicProcedure
    .input(
      z.object({
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        location: z.string().optional(),
        summary: z.string().optional(),
        skills: z.array(z.string()).optional(),
        experience: z.array(z.object({
          company: z.string(),
          position: z.string(),
          duration: z.string(),
        })).optional(),
        education: z.array(z.object({
          school: z.string(),
          degree: z.string(),
          field: z.string(),
        })).optional(),
        cvUrl: z.string().optional(),
        cvKey: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const candidateId = `candidate-${nanoid()}`;
      return createCandidate({
        id: candidateId,
        ...input,
        status: "new",
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }),

  // Update a candidate
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        location: z.string().optional(),
        summary: z.string().optional(),
        skills: z.array(z.string()).optional(),
        status: z.enum(["new", "reviewed", "shortlisted", "hired", "rejected"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...updates } = input;
      return updateCandidate(id, {
        ...updates,
        updatedAt: new Date(),
      });
    }),

  // Get applications for a candidate
  getApplications: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getApplications({ candidateId: input });
    }),
});
