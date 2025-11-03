import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { eq, and, desc, asc } from "drizzle-orm";
import * as schema from "@shared/schema";
import type {
  User,
  InsertUser,
  Lesson,
  InsertLesson,
  Progress,
  InsertProgress,
  Submission,
  InsertSubmission,
  RefreshToken,
  AuditLog,
} from "@shared/schema";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  getAllLessons(): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  getLessonBySlug(slug: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  updateLesson(id: string, updates: Partial<Lesson>): Promise<Lesson | undefined>;
  deleteLesson(id: string): Promise<boolean>;
  
  getUserProgress(userId: string): Promise<Progress[]>;
  getLessonProgress(userId: string, lessonId: string): Promise<Progress | undefined>;
  upsertProgress(progress: InsertProgress): Promise<Progress>;
  
  createSubmission(submission: InsertSubmission): Promise<Submission>;
  getUserSubmissions(userId: string, lessonId?: string): Promise<Submission[]>;
  
  createRefreshToken(userId: string, token: string, expiresAt: Date): Promise<RefreshToken>;
  getRefreshToken(token: string): Promise<RefreshToken | undefined>;
  deleteRefreshToken(token: string): Promise<boolean>;
  deleteUserRefreshTokens(userId: string): Promise<number>;
  
  createAuditLog(log: Omit<AuditLog, "id" | "createdAt">): Promise<AuditLog>;
}

export class PgStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id)).limit(1);
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1);
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.username, username)).limit(1);
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(schema.users).values(user).returning();
    return newUser;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [updated] = await db.update(schema.users).set(updates).where(eq(schema.users.id, id)).returning();
    return updated;
  }

  async getAllLessons(): Promise<Lesson[]> {
    return db.select().from(schema.lessons).where(eq(schema.lessons.published, true)).orderBy(asc(schema.lessons.moduleNumber), asc(schema.lessons.orderInModule));
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(schema.lessons).where(eq(schema.lessons.id, id)).limit(1);
    return lesson;
  }

  async getLessonBySlug(slug: string): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(schema.lessons).where(eq(schema.lessons.slug, slug)).limit(1);
    return lesson;
  }

  async createLesson(lesson: InsertLesson): Promise<Lesson> {
    const [newLesson] = await db.insert(schema.lessons).values(lesson).returning();
    return newLesson;
  }

  async updateLesson(id: string, updates: Partial<Lesson>): Promise<Lesson | undefined> {
    const [updated] = await db.update(schema.lessons).set({ ...updates, updatedAt: new Date() }).where(eq(schema.lessons.id, id)).returning();
    return updated;
  }

  async deleteLesson(id: string): Promise<boolean> {
    const result = await db.delete(schema.lessons).where(eq(schema.lessons.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async getUserProgress(userId: string): Promise<Progress[]> {
    return db.select().from(schema.progress).where(eq(schema.progress.userId, userId));
  }

  async getLessonProgress(userId: string, lessonId: string): Promise<Progress | undefined> {
    const [progress] = await db.select().from(schema.progress).where(
      and(eq(schema.progress.userId, userId), eq(schema.progress.lessonId, lessonId))
    ).limit(1);
    return progress;
  }

  async upsertProgress(progressData: InsertProgress): Promise<Progress> {
    const existing = await this.getLessonProgress(progressData.userId, progressData.lessonId);
    
    if (existing) {
      const [updated] = await db.update(schema.progress)
        .set(progressData)
        .where(eq(schema.progress.id, existing.id))
        .returning();
      return updated;
    } else {
      const [newProgress] = await db.insert(schema.progress).values(progressData).returning();
      return newProgress;
    }
  }

  async createSubmission(submission: InsertSubmission): Promise<Submission> {
    const [newSubmission] = await db.insert(schema.submissions).values(submission).returning();
    return newSubmission;
  }

  async getUserSubmissions(userId: string, lessonId?: string): Promise<Submission[]> {
    if (lessonId) {
      return db.select().from(schema.submissions).where(
        and(eq(schema.submissions.userId, userId), eq(schema.submissions.lessonId, lessonId))
      ).orderBy(desc(schema.submissions.createdAt));
    }
    return db.select().from(schema.submissions).where(eq(schema.submissions.userId, userId)).orderBy(desc(schema.submissions.createdAt));
  }

  async createRefreshToken(userId: string, token: string, expiresAt: Date): Promise<RefreshToken> {
    const [refreshToken] = await db.insert(schema.refreshTokens).values({ userId, token, expiresAt }).returning();
    return refreshToken;
  }

  async getRefreshToken(token: string): Promise<RefreshToken | undefined> {
    const [refreshToken] = await db.select().from(schema.refreshTokens).where(eq(schema.refreshTokens.token, token)).limit(1);
    return refreshToken;
  }

  async deleteRefreshToken(token: string): Promise<boolean> {
    const result = await db.delete(schema.refreshTokens).where(eq(schema.refreshTokens.token, token));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async deleteUserRefreshTokens(userId: string): Promise<number> {
    const result = await db.delete(schema.refreshTokens).where(eq(schema.refreshTokens.userId, userId));
    return result.rowCount || 0;
  }

  async createAuditLog(log: Omit<AuditLog, "id" | "createdAt">): Promise<AuditLog> {
    const [auditLog] = await db.insert(schema.auditLogs).values(log).returning();
    return auditLog;
  }
}

export const storage = new PgStorage();
