export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
    error?: {
        code: string;
        message: string;
    };
}


export type Student = {
  id: string;
  name: string;
  initials: string;
  total_coins: number;
  current_streak: number;
  daily_goal: number;
  joined_at: string;
};


export type SessionRow = {
  id: string;
  student_id: string;
  type: "deep_focus" | "quick_sprint" | "pomodoro";
  duration_ms: number;
  coins: number;
  status: "completed" | "abandoned";
  started_at: number;
  completed_at: number | null;
};

export type AchievementRow = {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked_at: string | null;
  progress: number;
  target: number;
  current: number;
};
