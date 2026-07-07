import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { fetchHistoryApi } from "../api/history.api";
import { mapHistory } from "../services/history.mapper";
import { MappedSession, Session } from "../types/types";

export function useHistory(filter?: "today" | "week" | "month") {
  const [sessions, setSessions] = useState<MappedSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(
    null
  );

  const fetchHistory = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError(null);

        const response =
          await fetchHistoryApi(filter, signal);

        if (signal?.aborted) return;

        setSessions(mapHistory(response));
      } catch (err: any) {
        if (
          err.name === "AbortError" ||
          err.name === "CanceledError"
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
    [filter]
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchHistory(controller.signal);

    return () => controller.abort();
  }, [fetchHistory]);

  return {
    sessions,
    loading,
    error,
    refetch: fetchHistory,
  };
}