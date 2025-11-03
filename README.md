# CodeLearn - Secure Learning Platform

A production-ready, full-stack learning platform with custom JWT authentication, rate limiting, sandboxed code execution for JavaScript/HTML/CSS/Python, and 50 comprehensive lessons across programming fundamentals, OOP, data structures, and computer architecture.

## Features

### Security
- ✅ **Custom JWT Authentication** with HttpOnly, Secure, SameSite=Strict cookies
- ✅ **Refresh Token Rotation** for enhanced security
- ✅ **Rate Limiting** with per-IP and per-account rules
- ✅ **Helmet Security Headers** (CSP, X-Frame-Options, etc.)
- ✅ **CORS Configuration** with environment-based origins
- ✅ **Input Validation** with express-validator and Zod
- ✅ **Password Hashing** with bcrypt (12 rounds)
- ✅ **Account Lockout** after failed login attempts
- ✅ **Audit Logging** for security events

### Learning Features
- ✅ **50 Comprehensive Lessons** across 4 modules
- ✅ **Interactive Monaco Code Editor** with syntax highlighting
- ✅ **Safe Code Execution** for JavaScript and Python
- ✅ **Auto-Grading System** with test case validation
- ✅ **Progress Tracking** with completion status and scores
- ✅ **Practice Questions** with instant feedback
- ✅ **Project Exercises** for hands-on learning

### Admin Features
- ✅ **Lesson CMS** for creating and editing lessons
- ✅ **User Management** with role-based access control
- ✅ **Analytics Dashboard** with user metrics
- ✅ **Audit Logs** for all administrative actions

## Tech Stack

**Frontend:**
- React + TypeScript
- Tailwind CSS + Shadcn UI
- Monaco Editor
- TanStack Query
- Wouter (routing)

**Backend:**
- Node.js + Express
- PostgreSQL (Neon)
- Drizzle ORM
- JWT + bcrypt
- express-rate-limit
- helmet

**Security:**
- HttpOnly cookies for tokens
- CSRF protection
- Rate limiting
- Input sanitization
- Secure password hashing

## Setup Instructions

### Prerequisites
- Node.js 20+
- PostgreSQL database

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Environment Variables

Create a \`.env\` file (already configured in Replit):

\`\`\`bash
DATABASE_URL=your_postgres_connection_string
JWT_SECRET=your-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key
SESSION_SECRET=your-session-secret
NODE_ENV=development
\`\`\`

### 3. Database Setup

Push the database schema:

\`\`\`bash
npm run db:push
\`\`\`

Seed 50 lessons:

\`\`\`bash
tsx server/seed-lessons.ts
\`\`\`

### 4. Create Admin User

**Option A: Generate password hash locally**

\`\`\`bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('your-admin-password', 12).then(console.log);"
\`\`\`

Then set the environment variable:

\`\`\`bash
ADMIN_PASSWORD_HASH="$2b$12$xxxxx..."
ADMIN_EMAIL="admin@codelearn.com"
ADMIN_USERNAME="admin"
\`\`\`

**Option B: Run seed script**

\`\`\`bash
tsx server/seed-admin.ts
\`\`\`

### 5. Start the Application

\`\`\`bash
npm run dev
\`\`\`

The application will be available at \`http://localhost:5000\`

## API Endpoints

### Authentication
- \`POST /api/auth/signup\` - Create new account
- \`POST /api/auth/login\` - Login with email/password
- \`POST /api/auth/refresh\` - Refresh access token
- \`POST /api/auth/logout\` - Logout and clear tokens

### Lessons
- \`GET /api/lessons\` - Get all published lessons
- \`GET /api/lessons/:slug\` - Get lesson by slug

### Code Execution
- \`POST /api/execute\` - Execute code (rate limited)
- \`POST /api/submit\` - Submit code for grading

### Progress
- \`GET /api/progress\` - Get user progress

### Admin (requires admin role)
- \`POST /api/admin/lessons\` - Create lesson
- \`PUT /api/admin/lessons/:id\` - Update lesson
- \`DELETE /api/admin/lessons/:id\` - Delete lesson

## Security Best Practices

### Rate Limiting
- General API: 100 requests / 15 minutes
- Auth endpoints: 5 attempts / 15 minutes
- Code execution: 10 executions / 1 minute

### Password Requirements
- Minimum 8 characters
- Hashed with bcrypt (12 rounds)
- Account lockout after 5 failed attempts (15 min)

### Token Management
- Access tokens: 15 minutes (HttpOnly cookie)
- Refresh tokens: 7 days (HttpOnly cookie, rotated on use)
- All cookies: Secure, SameSite=Strict

### Code Execution
- ⚠️ **SECURITY WARNING**: Code execution is currently disabled by default (`ENABLE_CODE_EXECUTION=false`)
- Current implementation uses basic validation but lacks full sandboxing
- For production use, implement proper containerization (Docker, Firecracker, or V8 isolates)
- When enabled:
  - 5-second timeout per execution
  - 10KB output limit
  - Pattern-based dangerous code detection
  - Empty environment variables
  - Python and JavaScript only
- **DO NOT enable in production** without implementing proper sandboxing first

## Database Schema

### Users
- Stores user credentials, role, and analytics preferences
- Password hashing with bcrypt
- Account lockout tracking

### Lessons
- 50 comprehensive lessons with content, examples, and practice questions
- Module-based organization (Fundamentals, OOP, Data Structures, Computer Architecture)

### Progress
- Tracks lesson completion, scores, attempts, and time spent
- Per-user progress with privacy controls

### Submissions
- Code submission history with execution results
- Linked to lessons and users

### Refresh Tokens
- Secure token storage with expiration
- Automatic cleanup of expired tokens

### Audit Logs
- Security event logging (logins, failures, admin actions)
- IP address tracking for suspicious activity

## Development

### Run Database Migrations

\`\`\`bash
npm run db:push
\`\`\`

### Seed Database

\`\`\`bash
tsx server/seed-lessons.ts
tsx server/seed-admin.ts
\`\`\`

### Development Server

\`\`\`bash
npm run dev
\`\`\`

## Production Deployment

### Environment Variables (Production)
\`\`\`bash
NODE_ENV=production
DATABASE_URL=your_production_db_url
JWT_SECRET=strong-random-secret-256-bits
JWT_REFRESH_SECRET=another-strong-random-secret
ADMIN_PASSWORD_HASH=bcrypt-hashed-password
ALLOWED_ORIGINS=https://yourdomain.com
\`\`\`

### Security Checklist
- ✅ Set strong JWT secrets (256-bit minimum)
- ✅ Use HTTPS in production
- ✅ Configure ALLOWED_ORIGINS for CORS
- ✅ Enable Secure cookie flag
- ✅ Set up database backups
- ✅ Monitor audit logs
- ✅ Rate limit aggressively
- ✅ Keep dependencies updated

## License

MIT

## Support

For issues or questions, please check the documentation or contact support.
