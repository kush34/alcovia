import { SESSION_CONFIG } from "@/features/history/constants";
import { Session } from "../types/types";

export function mapHistory(sessions: Session[]) {
  return sessions.map((session) => {
    const config = SESSION_CONFIG[session.type];

    return {
      ...session,
      Icon: config.Icon,
      color: config.color,
      iconColor: config.iconColor,
      type: config.label,
      duration: `${session.durationMs / 60000} min`,
      date: new Date(
        session.completedAt
      ).toLocaleString(),
    };
  });
}