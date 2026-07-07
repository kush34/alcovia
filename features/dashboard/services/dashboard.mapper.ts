// dashboard.mapper.ts

import type { DashboardData } from '../types/types';

export function mapDashboard(
    student: any,
    sessions: any[],
): DashboardData {

    return {
        id: student.id,

        name: student.name,

        totalSessions: sessions.length,

        coins: student.totalCoins,

        currentStreak: student.currentStreak,

        dailyGoal: student.dailyGoal,

        completedToday: student.completedToday,

        weekActivity: [
            {
                day: 'M',
                sessions: 2,
                today: false,
            },
            {
                day: 'T',
                sessions: 3,
                today: false,
            },
            {
                day: 'W',
                sessions: 1,
                today: false,
            },
            {
                day: 'T',
                sessions: 2,
                today: false,
            },
            {
                day: 'F',
                sessions: 2,
                today: false,
            },
            {
                day: 'S',
                sessions: 3,
                today: true,
            },
            {
                day: 'S',
                sessions: 0,
                today: false,
            },
        ],
    };
}