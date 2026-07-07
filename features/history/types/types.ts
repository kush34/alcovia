import { LucideIcon } from "lucide-react-native";

export type Session = {
  id: string;
  studentId: string;
  type: "deep_focus" | "quick_sprint" | "pomodoro";
  durationMs: number;
  coins: number;
  status: "completed" | "cancelled";
  startedAt: number;
  completedAt: number;
};

export interface MappedSession extends Omit<Session, "type"> {
  type: string;
  Icon: LucideIcon;
  color: string;
  iconColor: string;
  duration: string;
  date: string;
}