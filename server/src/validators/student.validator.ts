import { z } from "zod";

export const getStudentByIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Student id is required"),
  }),
});

export type GetStudentByIdDto = z.infer<typeof getStudentByIdSchema>["params"];

export const getSessionByIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Student id is required"),
    sessionId: z.string().min(1, "Session id is required"),
  }),
});

export type GetSessionByIdDto = z.infer<
  typeof getSessionByIdSchema
>["params"];


export const getStudentSessionsSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Student id is required"),
  }),
  query: z.object({
    limit: z.coerce.number().min(1).max(50).default(10),
    cursor: z.string().optional(),
    filter: z.enum(["today", "week", "month"]).optional(),
  }),
});

export type GetStudentSessionsDto = z.infer<
  typeof getStudentSessionsSchema
>;

export const getStudentAchievementsSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Student id is required"),
  }),
});

export type GetStudentAchievementsDto = z.infer<
  typeof getStudentAchievementsSchema
>["params"];


export const getStudentStatsSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Student id is required"),
  }),
  query: z.object({
    period: z.literal("week").default("week"),
  }),
});

export type GetStudentStatsDto = z.infer<typeof getStudentStatsSchema>;


export const createSessionSchema = z.object({
  params: z.object({
    id: z.string().min(1),
  }),
  body: z.object({
    type: z.enum([
      "deep_focus",
      "quick_sprint",
      "pomodoro",
    ]),
    durationMs: z.number().positive(),
    timeline: z
      .array(
        z.object({
          type: z.enum(["focus", "break"]),
          durationMs: z.number().positive(),
          startedAt: z.string().datetime(),
        })
      )
      .min(1),
  }),
});

export type CreateSessionDto = z.infer<
  typeof createSessionSchema
>;