import { Filter } from "@/app/(tabs)/history";
import { Colors } from "@/constants/Colors";
import { Target, Timer, Zap } from "lucide-react-native";

export const SESSION_CONFIG = {
  deep_focus: {
    Icon: Target,
    color: Colors.primaryLight,
    iconColor: Colors.primary,
    label: 'Deep Focus',
  },
  quick_sprint: {
    Icon: Zap,
    color: Colors.successLight,
    iconColor: Colors.success,
    label: 'Quick Sprint',
  },
  pomodoro: {
    Icon: Timer,
    color: Colors.amberLight,
    iconColor: Colors.amber,
    label: 'Pomodoro',
  },
} as const;


export const FILTER_MAP: Record<
  Filter,
  'today' | 'week' | 'month' | undefined
> = {
  Today: 'today',
  'This Week': 'week',
  'This Month': 'month',
  All: undefined,
};

export const FILTERS = [
  'Today',
  'This Week',
  'This Month',
  'All',
] as const;


