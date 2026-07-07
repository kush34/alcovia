export interface WeekActivity {
  day: string;
  sessions: number;
  today: boolean;
}

export interface DashboardData {
  id: string;
  name: string;

  totalSessions: number;
  coins: number;
  currentStreak: number;

  dailyGoal: number;
  completedToday: number;

  weekActivity: WeekActivity[];
}