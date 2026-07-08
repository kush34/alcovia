import { api } from "@/lib/api";

export type SessionType =
  | "deep_focus"
  | "quick_sprint"
  | "pomodoro";

export type TimelineEntry = {
  type: "focus" | "break";
  durationMs: number;
  startedAt: string;
};

export interface CreateSessionPayload {
  type: SessionType;
  durationMs: number;
  timeline: TimelineEntry[];
}

export interface CreateSessionResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    studentId: string;
    type: SessionType;
    durationMs: number;
    coinsEarned: number;
    completedAt: string;
  };
}

export const createSession = async (
  studentId: string,
  payload: CreateSessionPayload
) => {
  const { data } = await api.post<CreateSessionResponse>(
    `/students/${studentId}/sessions`,
    payload
  );

  return data;
};