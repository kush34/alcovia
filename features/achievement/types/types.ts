import type { Achievement, Student } from "@/types/api";

export type AchievementUI = Achievement & {
  unlocked: boolean;
  Icon: any;
  color: string;
  background: string;
};

export interface AchievementData {
  student: Student;
  achievements: AchievementUI[];
  stats: {
    unlocked: number;
    total: number;
    streak: number;
    coins: number;
  };
}