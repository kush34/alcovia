import {
  Award,
  Coins,
  Flame,
  Lock,
  Star,
  Sun,
  Trophy,
} from "lucide-react-native";

import { Colors } from "@/constants/Colors";
import type { Achievement } from "@/types/api";

const ICON_MAP = {
  award: Award,
  flame: Flame,
  coins: Coins,
  star: Star,
  trophy: Trophy,
  sunny: Sun,
} as const;

export function mapAchievement(
  student: any,
  achievements: Achievement[]
) {
  const mappedAchievements = achievements.map((achievement) => {
    const unlocked = achievement.unlockedAt !== null;

    const Icon =
      ICON_MAP[
        achievement.icon as keyof typeof ICON_MAP
      ] ?? Lock;

    return {
      ...achievement,
      unlocked,
      Icon,
      color: unlocked
        ? getColor(achievement.icon)
        : Colors.textTertiary,
      background: unlocked
        ? getBackground(achievement.icon)
        : Colors.surface,
    };
  });

  return {
    student,
    achievements: mappedAchievements,
    stats: {
      unlocked: mappedAchievements.filter(
        (a) => a.unlocked
      ).length,
      total: mappedAchievements.length,
      streak: student.currentStreak,
      coins: student.totalCoins,
      progress:
        mappedAchievements.length === 0
          ? 0
          : Math.round(
              (mappedAchievements.filter((a) => a.unlocked)
                .length /
                mappedAchievements.length) *
                100
            ),
    },
  };
}

function getColor(icon: string) {
  switch (icon) {
    case "award":
      return Colors.primary;

    case "flame":
      return Colors.amber;

    case "coins":
      return Colors.success;

    case "star":
      return Colors.primary;

    case "trophy":
      return Colors.amber;

    case "sunny":
      return Colors.amber;

    default:
      return Colors.primary;
  }
}

function getBackground(icon: string) {
  switch (icon) {
    case "award":
      return Colors.primaryLight;

    case "flame":
      return Colors.amberLight;

    case "coins":
      return Colors.successLight;

    case "star":
      return Colors.primaryLight;

    case "trophy":
      return Colors.amberLight;

    case "sunny":
      return Colors.amberLight;

    default:
      return Colors.primaryLight;
  }
}