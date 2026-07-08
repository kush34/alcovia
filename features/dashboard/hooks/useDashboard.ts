import { useCallback, useEffect, useState } from 'react';

import { getDashboard } from '@/features/dashboard/api/achievement.api';
import { mapDashboard } from '@/features/dashboard/services/dashboard.mapper';
import type { DashboardData } from '@/features/dashboard/types/types';

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchDashboard = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError(null);

        const { student, sessions } = await getDashboard(signal);

        if (signal?.aborted) return;

        setData(mapDashboard(student, sessions));
      } catch (err: any) {
        if (
          signal?.aborted ||
          err.name === 'CanceledError' ||
          err.name === 'AbortError'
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

    fetchDashboard(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchDashboard]);

  return {
    data,
    loading,
    error,
    refetch: () => fetchDashboard(),
  };
}