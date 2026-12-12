import { mapDashboard } from "@/features/dashboard/services/dashboard.mapper";

describe("mapDashboard", () => {
  it("maps student stats and counts sessions", () => {
    const dashboard = mapDashboard(
      {
        id: "stu_01",
        name: "Ava",
        totalCoins: 120,
        currentStreak: 4,
        dailyGoal: 3,
        completedToday: 2,
      },
      [{ id: "ses_01" }, { id: "ses_02" }]
    );

    expect(dashboard).toMatchObject({
      id: "stu_01",
      name: "Ava",
      coins: 120,
      currentStreak: 4,
      dailyGoal: 3,
      completedToday: 2,
      totalSessions: 2,
    });
    expect(dashboard.weekActivity).toHaveLength(7);
  });
});
