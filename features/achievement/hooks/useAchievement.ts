import { useCallback, useEffect, useState } from "react";
import { fetchAchievementsApi } from "../api/api.achievement";
import { AchievementData } from "../types/types";
import { mapAchievement } from "../services/achievement.mapper";


export function useAchievement() {
  const [data, setData] = useState<AchievementData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchAchievements = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError(null);

        const { student, achievements } =
          await fetchAchievementsApi(signal);

        if (signal?.aborted) return;

        setData(
          mapAchievement(student, achievements)
        );
      } catch (err: any) {
        if (
          signal?.aborted ||
          err.name === "CanceledError" ||
          err.name === "AbortError"
        ) {
          return;
        }

        setError(err);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchAchievements(controller.signal);

    return () => controller.abort();
  }, [fetchAchievements]);

  return {
    data,
    loading,
    error,
    refetch: () => fetchAchievements(),
  };
}