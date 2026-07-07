import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { ZodError } from 'zod';
import { initDb } from './db';
import studentRoutes from './routes/students.routes';
import APIResponse from './utils/APIResponse';
import ApiError from './utils/ApiError';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

initDb();

// ============================================================
// YOUR ROUTES GO HERE
// See API-SPEC.md for the full endpoint reference.
//
// Suggested structure:
//   import studentRoutes from './routes/students';
//   app.use('/api/students', studentRoutes);
//
// The database is already seeded with fixture data.
// Run `npm run seed` if you need to reset it.
// ============================================================

app.use("/api/students", studentRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

app.use((_req, res) => {
  return APIResponse.error(res, {
    statusCode: 404,
    error: "Not found",
    code: "NOT_FOUND",
  });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) {
    return APIResponse.error(res, {
      statusCode: 400,
      error: error.issues
        .map((issue) => `${issue.path.join(".") || "request"}: ${issue.message}`)
        .join("; "),
      code: "BAD_REQUEST",
    });
  }

  if (error instanceof ApiError) {
    return APIResponse.error(res, {
      statusCode: error.statusCode,
      error: error.message,
      code: error.code,
    });
  }

  return APIResponse.error(res, {
    statusCode: 500,
    error: "Internal server error",
    code: "INTERNAL_SERVER_ERROR",
  });
});

app.listen(PORT, () => {
  console.log(`Alcovia API running on http://localhost:${PORT}`);
});
