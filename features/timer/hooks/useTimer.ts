import { useCallback, useEffect, useRef, useState } from "react";

export type SessionType =
  | "deep_focus"
  | "quick_sprint"
  | "pomodoro";

export type TimelineEntry = {
  type: "focus" | "break";
  durationMs: number;
  startedAt: string;
};

type TimerStatus =
  | "idle"
  | "running"
  | "paused"
  | "completed";

interface UseTimerOptions {
  durationMs: number;
  sessionType: SessionType;
  onComplete?: (payload: {
    type: SessionType;
    durationMs: number;
    timeline: TimelineEntry[];
  }) => void | Promise<void>;
}

export const useTimer = ({
  durationMs,
  sessionType,
  onComplete,
}: UseTimerOptions) => {
  const [remainingMs, setRemainingMs] = useState(durationMs);
  const [status, setStatus] =
    useState<TimerStatus>("idle");

  const intervalRef = useRef<NodeJS.Timeout | null>(
    null
  );

  const timelineRef = useRef<TimelineEntry[]>([]);
  const segmentStartRef = useRef<number | null>(null);

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const saveFocusSegment = useCallback(() => {
    if (!segmentStartRef.current) return;

    const duration = Date.now() - segmentStartRef.current;

    timelineRef.current.push({
      type: "focus",
      durationMs: duration,
      startedAt: new Date(
        segmentStartRef.current
      ).toISOString(),
    });

    segmentStartRef.current = null;
  }, []);

  const complete = useCallback(async () => {
    clear();

    saveFocusSegment();

    setStatus("completed");
    setRemainingMs(0);

    await onComplete?.({
      type: sessionType,
      durationMs,
      timeline: timelineRef.current,
    });
  }, [
    durationMs,
    onComplete,
    saveFocusSegment,
    sessionType,
  ]);

  const start = useCallback(() => {
    if (status === "running") return;

    segmentStartRef.current = Date.now();

    setStatus("running");

    intervalRef.current = setInterval(() => {
      setRemainingMs((prev) => {
        if (prev <= 1000) {
          complete();
          return 0;
        }

        return prev - 1000;
      });
    }, 1000);
  }, [complete, status]);

  const pause = useCallback(() => {
    if (status !== "running") return;

    clear();

    saveFocusSegment();

    setStatus("paused");
  }, [saveFocusSegment, status]);

  const resume = useCallback(() => {
    if (status !== "paused") return;

    segmentStartRef.current = Date.now();

    setStatus("running");

    intervalRef.current = setInterval(() => {
      setRemainingMs((prev) => {
        if (prev <= 1000) {
          complete();
          return 0;
        }

        return prev - 1000;
      });
    }, 1000);
  }, [complete, status]);

  const reset = useCallback(() => {
    clear();

    timelineRef.current = [];
    segmentStartRef.current = null;

    setRemainingMs(durationMs);
    setStatus("idle");
  }, [durationMs]);

  useEffect(() => {
    return () => clear();
  }, []);

  return {
    remainingMs,
    status,

    isRunning: status === "running",
    isPaused: status === "paused",
    isCompleted: status === "completed",

    progress:
      (durationMs - remainingMs) / durationMs,

    timeline: timelineRef.current,

    start,
    pause,
    resume,
    reset,
  };
};