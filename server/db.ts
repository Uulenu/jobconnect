import { eq, and, like, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  jobs,
  candidates,
  applications,
  savedJobs,
  recruiterProfiles,
  jobSeekerProfiles,
  activityLog,
  type Job,
  type Candidate,
  type Application,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Jobs queries
export async function getJobs(filters?: {
  location?: string;
  status?: string;
  search?: string;
}) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db.select().from(jobs);

  if (filters?.status) {
    query = query.where(eq(jobs.status, filters.status as any));
  }

  if (filters?.location) {
    query = query.where(like(jobs.location, `%${filters.location}%`));
  }

  if (filters?.search) {
    query = query.where(like(jobs.title, `%${filters.search}%`));
  }

  return query.orderBy(desc(jobs.createdAt));
}

export async function getJobById(jobId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(jobs).where(eq(jobs.id, jobId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createJob(job: typeof jobs.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(jobs).values(job);
  return job;
}

export async function updateJob(jobId: string, updates: Partial<typeof jobs.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(jobs).set(updates).where(eq(jobs.id, jobId));
  return getJobById(jobId);
}

export async function deleteJob(jobId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(jobs).where(eq(jobs.id, jobId));
}

// Candidates queries
export async function getCandidates(filters?: {
  status?: string;
  search?: string;
}) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db.select().from(candidates);

  if (filters?.status) {
    query = query.where(eq(candidates.status, filters.status as any));
  }

  if (filters?.search) {
    query = query.where(
      like(candidates.firstName, `%${filters.search}%`)
    );
  }

  return query.orderBy(desc(candidates.createdAt));
}

export async function getCandidateById(candidateId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(candidates)
    .where(eq(candidates.id, candidateId))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createCandidate(candidate: typeof candidates.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(candidates).values(candidate);
  return candidate;
}

export async function updateCandidate(
  candidateId: string,
  updates: Partial<typeof candidates.$inferInsert>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(candidates).set(updates).where(eq(candidates.id, candidateId));
  return getCandidateById(candidateId);
}

// Applications queries
export async function getApplications(filters?: {
  jobId?: string;
  candidateId?: string;
  status?: string;
}) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db.select().from(applications);

  const conditions: any[] = [];
  if (filters?.jobId) {
    conditions.push(eq(applications.jobId, filters.jobId));
  }
  if (filters?.candidateId) {
    conditions.push(eq(applications.candidateId, filters.candidateId));
  }
  if (filters?.status) {
    conditions.push(eq(applications.status, filters.status as any));
  }

  if (conditions.length > 0) {
    query = query.where(and(...conditions));
  }

  return query.orderBy(desc(applications.appliedAt));
}

export async function getApplicationById(applicationId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(applications)
    .where(eq(applications.id, applicationId))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createApplication(app: typeof applications.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(applications).values(app);
  return app;
}

export async function updateApplication(
  applicationId: string,
  updates: Partial<typeof applications.$inferInsert>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(applications).set(updates).where(eq(applications.id, applicationId));
  return getApplicationById(applicationId);
}

// Saved jobs queries
export async function getSavedJobs(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(savedJobs).where(eq(savedJobs.userId, userId));
}

export async function savejob(userId: number, jobId: string, id: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(savedJobs).values({ id, userId, jobId });
}

export async function unsaveJob(userId: number, jobId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(savedJobs)
    .where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
}

// Recruiter profiles queries
export async function getRecruiterProfile(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(recruiterProfiles)
    .where(eq(recruiterProfiles.userId, userId))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createRecruiterProfile(
  profile: typeof recruiterProfiles.$inferInsert
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(recruiterProfiles).values(profile);
  return profile;
}

export async function updateRecruiterProfile(
  userId: number,
  updates: Partial<typeof recruiterProfiles.$inferInsert>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(recruiterProfiles).set(updates).where(eq(recruiterProfiles.userId, userId));
  return getRecruiterProfile(userId);
}

// Job seeker profiles queries
export async function getJobSeekerProfile(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(jobSeekerProfiles)
    .where(eq(jobSeekerProfiles.userId, userId))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createJobSeekerProfile(
  profile: typeof jobSeekerProfiles.$inferInsert
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(jobSeekerProfiles).values(profile);
  return profile;
}

export async function updateJobSeekerProfile(
  userId: number,
  updates: Partial<typeof jobSeekerProfiles.$inferInsert>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(jobSeekerProfiles).set(updates).where(eq(jobSeekerProfiles.userId, userId));
  return getJobSeekerProfile(userId);
}

// Activity log queries
export async function logActivity(
  activity: typeof activityLog.$inferInsert
) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot log activity: database not available");
    return;
  }

  try {
    await db.insert(activityLog).values(activity);
  } catch (error) {
    console.error("[Database] Failed to log activity:", error);
  }
}

export async function getActivityLog(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(activityLog)
    .where(eq(activityLog.userId, userId))
    .orderBy(desc(activityLog.createdAt))
    .limit(limit);
}
