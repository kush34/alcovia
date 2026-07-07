import { getDb } from "../db";
import { Student,SessionRow, AchievementRow } from "../types";
import { CreateSessionDto } from "../validators/student.validator";
import ApiError from "../utils/ApiError";

export const getStudentByIdService = async (id: string) => {
  const db = getDb();

  const stmt = db.prepare(`
    SELECT
      s.id,
      s.name,
      s.initials,
      s.total_coins,
      s.current_streak,
      s.daily_goal,
      s.joined_at,
      (
        SELECT COUNT(*)
        FROM sessions sess
        WHERE sess.student_id = s.id
          AND DATE(sess.completed_at) = DATE('now', 'localtime')
      ) AS sessions_completed_today
    FROM students s
    WHERE s.id = ?
  `);

  const student = stmt.get(id) as
    | (Student & {
        sessions_completed_today: number;
      })
    | undefined;

  if (!student) {
    return null;
  }

  return {
    id: student.id,
    name: student.name,
    initials: student.initials,
    totalCoins: student.total_coins,
    currentStreak: student.current_streak,
    dailyGoal: student.daily_goal,
    joinedAt: student.joined_at,
    completedToday: student.sessions_completed_today,
  };
};


type TimelineRow = {
  type: "focus" | "break";
  duration_ms: number;
  started_at: string;
};

export const getSessionByIdService = async (
  studentId: string,
  sessionId: string
) => {
  const db = getDb();

  const session = db
    .prepare(
      `
      SELECT *
      FROM sessions
      WHERE id = ? AND student_id = ?
      `
    )
    .get(sessionId, studentId) as SessionRow | undefined;

  if (!session) {
    return null;
  }

  const timeline = db
    .prepare(
      `
      SELECT
        type,
        duration_ms,
        started_at
      FROM session_timeline
      WHERE session_id = ?
      ORDER BY started_at ASC
      `
    )
    .all(sessionId) as TimelineRow[];

  return {
    id: session.id,
    studentId: session.student_id,
    type: session.type,
    durationMs: session.duration_ms,
    coins: session.coins,
    status: session.status,
    startedAt: new Date(session.started_at).toISOString(),
    completedAt: session.completed_at
      ? new Date(session.completed_at).toISOString()
      : null,
    timeline: timeline.map((item) => ({
      type: item.type,
      durationMs: item.duration_ms,
      startedAt: item.started_at,
    })),
  };
};





type Params = {
  studentId: string;
  limit: number;
  cursor?: string;
  filter?: "today" | "week" | "month";
};

type CursorState = {
  id: string;
};

export const getStudentSessionsService = async ({
  studentId,
  limit,
  cursor,
  filter,
}: Params) => {
  const db = getDb();

  let cursorSession: { id: string; started_at: number } | undefined;

  if (cursor) {
    try {
      const decoded = JSON.parse(
        Buffer.from(cursor, "base64").toString("utf8")
      ) as CursorState;

      if (!decoded?.id) {
        throw new Error("Invalid cursor");
      }

      cursorSession = db
        .prepare(
          `
          SELECT id, started_at
          FROM sessions
          WHERE id = ? AND student_id = ?
          `
        )
        .get(decoded.id, studentId) as
        | { id: string; started_at: number }
        | undefined;

      if (!cursorSession) {
        throw new Error("Invalid cursor");
      }
    } catch {
      throw new ApiError(400, "BAD_REQUEST", "Invalid cursor");
    }
  }

  const conditions = ["student_id = ?"];
  const values: any[] = [studentId];

  if (cursorSession) {
    conditions.push("(started_at < ? OR (started_at = ? AND id < ?))");
    values.push(cursorSession.started_at, cursorSession.started_at, cursorSession.id);
  }

  if (filter) {
    const now = new Date();
    let from = 0;

    switch (filter) {
      case "today":
        from = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate()
        ).getTime();
        break;

      case "week":
        from = now.getTime() - 7 * 24 * 60 * 60 * 1000;
        break;

      case "month":
        from = now.getTime() - 30 * 24 * 60 * 60 * 1000;
        break;
    }

    conditions.push("started_at >= ?");
    values.push(from);
  }

  const sessions = db
    .prepare(
      `
      SELECT *
      FROM sessions
      WHERE ${conditions.join(" AND ")}
      ORDER BY started_at DESC, id DESC
      LIMIT ?
      `
    )
    .all(...values, limit + 1) as SessionRow[];

  const hasMore = sessions.length > limit;

  const result = hasMore ? sessions.slice(0, limit) : sessions;

  const nextCursor =
    hasMore && result.length
      ? Buffer.from(
          JSON.stringify({
            id: result[result.length - 1].id,
          })
        ).toString("base64")
      : null;

  return {
    data: result.map((session) => ({
      id: session.id,
      studentId: session.student_id,
      type: session.type,
      durationMs: session.duration_ms,
      coins: session.coins,
      status: session.status,
      startedAt: session.started_at,
      completedAt: session.completed_at,
    })),
    cursor: nextCursor,
    hasMore,
  };
};


export const getStudentAchievementsService = async (studentId: string) => {
  const db = getDb();

  // Verify student exists
  const student = db
    .prepare("SELECT id FROM students WHERE id = ?")
    .get(studentId);

  if (!student) {
    return null;
  }

  const achievements = db
    .prepare(
      `
      SELECT
        id,
        name,
        description,
        icon,
        unlocked_at,
        progress,
        target,
        current
      FROM achievements
      WHERE student_id = ?
      ORDER BY unlocked_at DESC, progress DESC, name ASC
      `
    )
    .all(studentId) as AchievementRow[];

  return achievements.map((achievement) => ({
    id: achievement.id,
    name: achievement.name,
    description: achievement.description,
    icon: achievement.icon, // Ionicons icon name
    unlockedAt: achievement.unlocked_at,
    progress: achievement.progress,
    target: achievement.target,
    current: achievement.current,
  }));
};



// services/stats.service.ts

const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export const getStudentStatsService = async (studentId: string) => {
  const db = getDb();

  const student = db
    .prepare(
      `
      SELECT
        total_coins,
        current_streak,
        daily_goal
      FROM students
      WHERE id = ?
      `
    )
    .get(studentId) as
    | {
        total_coins: number;
        current_streak: number;
        daily_goal: number;
      }
    | undefined;

  if (!student) {
    return null;
  }

  const now = new Date();

  // Start of today
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).getTime();

  // Beginning of current week (Sunday)
  const startOfWeek = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() - now.getDay()
  ).getTime();

  const endOfWeek = startOfWeek + 7 * 24 * 60 * 60 * 1000;

  // Total completed sessions this week
  const totalSessionsRow = db
    .prepare(
      `
      SELECT COUNT(*) as count
      FROM sessions
      WHERE student_id = ?
        AND status = 'completed'
        AND started_at >= ?
        AND started_at < ?
      `
    )
    .get(studentId, startOfWeek, endOfWeek) as { count: number };

  // Completed today
  const todayCompletedRow = db
    .prepare(
      `
      SELECT COUNT(*) as count
      FROM sessions
      WHERE student_id = ?
        AND status = 'completed'
        AND started_at >= ?
      `
    )
    .get(studentId, startOfToday) as { count: number };

  // Sessions grouped by weekday
  const weeklySessions = db
    .prepare(
      `
      SELECT started_at
      FROM sessions
      WHERE student_id = ?
        AND status = 'completed'
        AND started_at >= ?
        AND started_at < ?
      `
    )
    .all(studentId, startOfWeek, endOfWeek) as {
    started_at: number;
  }[];

  const counts = {
    sun: 0,
    mon: 0,
    tue: 0,
    wed: 0,
    thu: 0,
    fri: 0,
    sat: 0,
  };

  for (const session of weeklySessions) {
    const day = DAYS[new Date(session.started_at).getDay()];
    counts[day as keyof typeof counts]++;
  }

  return {
    totalSessions: totalSessionsRow.count,
    totalCoins: student.total_coins,
    streak: student.current_streak,
    todayCompleted: todayCompletedRow.count,
    dailyGoal: student.daily_goal,
    sessionsPerDay: [
      { day: "mon", count: counts.mon },
      { day: "tue", count: counts.tue },
      { day: "wed", count: counts.wed },
      { day: "thu", count: counts.thu },
      { day: "fri", count: counts.fri },
      { day: "sat", count: counts.sat },
      { day: "sun", count: counts.sun },
    ],
  };
};

type CreateSessionBody = CreateSessionDto["body"];

const getDayKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const postStreakNotification = async (payload: {
  studentId: string;
  studentName: string;
  sessionsToday: number;
  streak: number;
  date: string;
}) => {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch {
    return false;
  }
};

export const createSessionService = async (
  studentId: string,
  body: CreateSessionBody
) => {
  const db = getDb();

  const student = db
    .prepare(
      `
      SELECT
        id,
        name,
        current_streak
      FROM students
      WHERE id = ?
      `
    )
    .get(studentId) as
    | {
        id: string;
        name: string;
        current_streak: number;
      }
    | undefined;

  if (!student) {
    return null;
  }

  const startedAt = new Date(body.timeline[0].startedAt);
  const startedAtMs = startedAt.getTime();
  const completedAtMs = startedAtMs + body.durationMs;
  const coins = Math.floor(body.durationMs / 30000);
  const sessionId = `ses_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  const createSession = db.transaction(() => {
    db.prepare(
      `
      INSERT INTO sessions (
        id,
        student_id,
        type,
        duration_ms,
        coins,
        status,
        started_at,
        completed_at
      )
      VALUES (?, ?, ?, ?, ?, 'completed', ?, ?)
      `
    ).run(
      sessionId,
      studentId,
      body.type,
      body.durationMs,
      coins,
      startedAtMs,
      completedAtMs
    );

    const insertTimeline = db.prepare(
      `
      INSERT INTO session_timeline (
        session_id,
        type,
        duration_ms,
        started_at
      )
      VALUES (?, ?, ?, ?)
      `
    );

    for (const item of body.timeline) {
      insertTimeline.run(
        sessionId,
        item.type,
        item.durationMs,
        item.startedAt
      );
    }

    db.prepare(
      `
      UPDATE students
      SET total_coins = total_coins + ?
      WHERE id = ?
      `
    ).run(coins, studentId);
  });

  createSession();

  const now = new Date();
  const day = getDayKey(now);
  const startOfDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).getTime();
  const endOfDay = startOfDay + 24 * 60 * 60 * 1000;

  const todayCount = db
    .prepare(
      `
      SELECT COUNT(*) as count
      FROM sessions
      WHERE student_id = ?
        AND status = 'completed'
        AND started_at >= ?
        AND started_at < ?
      `
    )
    .get(studentId, startOfDay, endOfDay) as { count: number };

  const existingNotification = db
    .prepare(
      `
      SELECT id
      FROM streak_notifications
      WHERE student_id = ? AND day = ?
      `
    )
    .get(studentId, day);

  if (todayCount.count >= 3 && !existingNotification) {
    const notified = await postStreakNotification({
      studentId,
      studentName: student.name,
      sessionsToday: todayCount.count,
      streak: student.current_streak,
      date: day,
    });

    if (notified) {
      db.prepare(
        `
        INSERT INTO streak_notifications (
          student_id,
          day,
          notified_at
        )
        VALUES (?, ?, ?)
        `
      ).run(studentId, day, new Date().toISOString());
    }
  }

  return getSessionByIdService(studentId, sessionId);
};
