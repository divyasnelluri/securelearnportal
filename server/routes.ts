import type { Express } from "express";
import { createServer, type Server } from "http";
import cookieParser from "cookie-parser";
import { body, validationResult } from "express-validator";
import { storage } from "./storage";
import {
  hashPassword,
  verifyPassword,
  generateAccessToken,
  generateRefreshToken,
  getRefreshTokenExpiry,
} from "./auth";
import { authenticate, requireAdmin, optionalAuth, type AuthRequest } from "./middleware/auth";
import { setupSecurity, generalLimiter, authLimiter, codeLimiter } from "./middleware/security";
import { executeCode } from "./code-runner";
import { signupSchema, loginSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(cookieParser());
  
  setupSecurity(app);

  app.use("/api", generalLimiter);

  app.post(
    "/api/auth/signup",
    authLimiter,
    body("email").isEmail(),
    body("username").isLength({ min: 3, max: 30 }).trim(),
    body("password").isLength({ min: 8 }),
    async (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      try {
        const parsed = signupSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: "Invalid input", details: parsed.error.errors });
        }

        const { email, username, password } = parsed.data;

        const existingUser = await storage.getUserByEmail(email);
        if (existingUser) {
          return res.status(400).json({ error: "Email already registered" });
        }

        const existingUsername = await storage.getUserByUsername(username);
        if (existingUsername) {
          return res.status(400).json({ error: "Username already taken" });
        }

        const passwordHash = await hashPassword(password);
        const user = await storage.createUser({ email, username, passwordHash });

        await storage.createAuditLog({
          userId: user.id,
          action: "user_signup",
          details: { email, username },
          ipAddress: req.ip || req.socket.remoteAddress || null,
        });

        const accessToken = generateAccessToken({
          userId: user.id,
          email: user.email,
          role: user.role,
        });
        
        const refreshToken = generateRefreshToken();
        const refreshExpiry = getRefreshTokenExpiry();
        await storage.createRefreshToken(user.id, refreshToken, refreshExpiry);

        res.cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
        });

        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        const { passwordHash: _, ...userWithoutPassword } = user;
        res.status(201).json({ user: userWithoutPassword });
      } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ error: "Failed to create account" });
      }
    }
  );

  app.post(
    "/api/auth/login",
    authLimiter,
    body("email").isEmail(),
    body("password").notEmpty(),
    async (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      try {
        const parsed = loginSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: "Invalid input" });
        }

        const { email, password } = parsed.data;

        const user = await storage.getUserByEmail(email);
        if (!user) {
          return res.status(401).json({ error: "Invalid credentials" });
        }

        if (user.accountLockedUntil && user.accountLockedUntil > new Date()) {
          return res.status(403).json({ 
            error: "Account temporarily locked due to too many failed login attempts" 
          });
        }

        const validPassword = await verifyPassword(password, user.passwordHash);
        if (!validPassword) {
          const failedAttempts = (user.failedLoginAttempts || 0) + 1;
          const updates: any = { failedLoginAttempts: failedAttempts };

          if (failedAttempts >= 5) {
            const lockUntil = new Date();
            lockUntil.setMinutes(lockUntil.getMinutes() + 15);
            updates.accountLockedUntil = lockUntil;
          }

          await storage.updateUser(user.id, updates);

          await storage.createAuditLog({
            userId: user.id,
            action: "failed_login",
            details: { email, failedAttempts },
            ipAddress: req.ip || req.socket.remoteAddress || null,
          });

          return res.status(401).json({ error: "Invalid credentials" });
        }

        await storage.updateUser(user.id, {
          failedLoginAttempts: 0,
          accountLockedUntil: null,
          lastLoginAt: new Date(),
        });

        await storage.createAuditLog({
          userId: user.id,
          action: "user_login",
          details: { email },
          ipAddress: req.ip || req.socket.remoteAddress || null,
        });

        const accessToken = generateAccessToken({
          userId: user.id,
          email: user.email,
          role: user.role,
        });
        
        const refreshToken = generateRefreshToken();
        const refreshExpiry = getRefreshTokenExpiry();
        await storage.createRefreshToken(user.id, refreshToken, refreshExpiry);

        res.cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
        });

        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        const { passwordHash: _, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword });
      } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Login failed" });
      }
    }
  );

  app.post("/api/auth/refresh", async (req, res) => {
    try {
      const refreshToken = req.cookies?.refreshToken;
      if (!refreshToken) {
        return res.status(401).json({ error: "No refresh token" });
      }

      const tokenData = await storage.getRefreshToken(refreshToken);
      if (!tokenData || tokenData.expiresAt < new Date()) {
        return res.status(401).json({ error: "Invalid or expired refresh token" });
      }

      const user = await storage.getUser(tokenData.userId);
      if (!user) {
        return res.status(401).json({ error: "User not found" });
      }

      await storage.deleteRefreshToken(refreshToken);

      const newAccessToken = generateAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });
      
      const newRefreshToken = generateRefreshToken();
      const refreshExpiry = getRefreshTokenExpiry();
      await storage.createRefreshToken(user.id, newRefreshToken, refreshExpiry);

      res.cookie("accessToken", newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60 * 1000,
      });

      res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.json({ success: true });
    } catch (error) {
      console.error("Token refresh error:", error);
      res.status(500).json({ error: "Failed to refresh token" });
    }
  });

  app.post("/api/auth/logout", authenticate, async (req: AuthRequest, res) => {
    try {
      const refreshToken = req.cookies?.refreshToken;
      if (refreshToken) {
        await storage.deleteRefreshToken(refreshToken);
      }

      res.clearCookie("accessToken");
      res.clearCookie("refreshToken");

      res.json({ success: true });
    } catch (error) {
      console.error("Logout error:", error);
      res.status(500).json({ error: "Logout failed" });
    }
  });

  app.get("/api/user/me", authenticate, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const { passwordHash: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.get("/api/lessons", optionalAuth, async (req: AuthRequest, res) => {
    try {
      const lessons = await storage.getAllLessons();
      
      if (req.user) {
        const progress = await storage.getUserProgress(req.user.userId);
        const progressMap = new Map(progress.map(p => [p.lessonId, p]));
        
        const lessonsWithProgress = lessons.map(lesson => ({
          ...lesson,
          userProgress: progressMap.get(lesson.id) || null,
        }));
        
        return res.json(lessonsWithProgress);
      }
      
      res.json(lessons);
    } catch (error) {
      console.error("Get lessons error:", error);
      res.status(500).json({ error: "Failed to fetch lessons" });
    }
  });

  app.get("/api/lessons/:slug", optionalAuth, async (req: AuthRequest, res) => {
    try {
      const lesson = await storage.getLessonBySlug(req.params.slug);
      if (!lesson) {
        return res.status(404).json({ error: "Lesson not found" });
      }

      if (req.user) {
        const progress = await storage.getLessonProgress(req.user.userId, lesson.id);
        return res.json({ ...lesson, userProgress: progress || null });
      }

      res.json(lesson);
    } catch (error) {
      console.error("Get lesson error:", error);
      res.status(500).json({ error: "Failed to fetch lesson" });
    }
  });

  app.post(
    "/api/execute",
    authenticate,
    codeLimiter,
    body("code").isString().notEmpty(),
    body("language").isIn(["javascript", "python", "html", "css"]),
    async (req: AuthRequest, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      try {
        const { code, language } = req.body;
        const result = await executeCode(code, language);
        res.json(result);
      } catch (error) {
        console.error("Code execution error:", error);
        res.status(500).json({ error: "Code execution failed" });
      }
    }
  );

  app.post(
    "/api/submit",
    authenticate,
    body("lessonId").isString().notEmpty(),
    body("code").isString().notEmpty(),
    body("language").isIn(["javascript", "python", "html", "css"]),
    async (req: AuthRequest, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      try {
        const { lessonId, code, language } = req.body;
        
        const lesson = await storage.getLesson(lessonId);
        if (!lesson) {
          return res.status(404).json({ error: "Lesson not found" });
        }

        const result = await executeCode(code, language);
        
        const submission = await storage.createSubmission({
          userId: req.user!.userId,
          lessonId,
          code,
          language,
          result,
          passed: result.success,
        });

        const progress = await storage.getLessonProgress(req.user!.userId, lessonId);
        const attempts = (progress?.attempts || 0) + 1;
        
        await storage.upsertProgress({
          userId: req.user!.userId,
          lessonId,
          attempts,
          lastAttemptAt: new Date(),
        });

        res.json({ submission, result });
      } catch (error) {
        console.error("Submit code error:", error);
        res.status(500).json({ error: "Failed to submit code" });
      }
    }
  );

  app.get("/api/progress", authenticate, async (req: AuthRequest, res) => {
    try {
      const progress = await storage.getUserProgress(req.user!.userId);
      res.json(progress);
    } catch (error) {
      console.error("Get progress error:", error);
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.post(
    "/api/admin/lessons",
    authenticate,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const lesson = await storage.createLesson(req.body);
        
        await storage.createAuditLog({
          userId: req.user!.userId,
          action: "lesson_created",
          details: { lessonId: lesson.id, title: lesson.title },
          ipAddress: req.ip || req.socket.remoteAddress || null,
        });

        res.status(201).json(lesson);
      } catch (error) {
        console.error("Create lesson error:", error);
        res.status(500).json({ error: "Failed to create lesson" });
      }
    }
  );

  app.put(
    "/api/admin/lessons/:id",
    authenticate,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const lesson = await storage.updateLesson(req.params.id, req.body);
        if (!lesson) {
          return res.status(404).json({ error: "Lesson not found" });
        }

        await storage.createAuditLog({
          userId: req.user!.userId,
          action: "lesson_updated",
          details: { lessonId: lesson.id, title: lesson.title },
          ipAddress: req.ip || req.socket.remoteAddress || null,
        });

        res.json(lesson);
      } catch (error) {
        console.error("Update lesson error:", error);
        res.status(500).json({ error: "Failed to update lesson" });
      }
    }
  );

  app.delete(
    "/api/admin/lessons/:id",
    authenticate,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const deleted = await storage.deleteLesson(req.params.id);
        if (!deleted) {
          return res.status(404).json({ error: "Lesson not found" });
        }

        await storage.createAuditLog({
          userId: req.user!.userId,
          action: "lesson_deleted",
          details: { lessonId: req.params.id },
          ipAddress: req.ip || req.socket.remoteAddress || null,
        });

        res.json({ success: true });
      } catch (error) {
        console.error("Delete lesson error:", error);
        res.status(500).json({ error: "Failed to delete lesson" });
      }
    }
  );

  const httpServer = createServer(app);
  return httpServer;
}
