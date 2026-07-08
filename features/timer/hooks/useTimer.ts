import { useCallback, useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type SessionType =
  | "deep_focus"
  | "quick_sprint"
  | "pomodoro";

export type TimelineEntry = {
  type: "focus" | "break";
  durationMs: number;
  startedAt: string;
};

export type TimerStatus =
  | "idle"
  | "running"
  | "paused"
  | "completed";

export type SessionState = {
  remainingMs: number;
  durationMs: number;
  status: TimerStatus;
  timeline: TimelineEntry[];
  segmentStart: number | null;
};

type SessionMap = Record<SessionType, SessionState>;

interface UseTimerOptions {
  onComplete?: (
    payload: {
      type: SessionType;
      durationMs: number;
      timeline: TimelineEntry[];
    }
  ) => void | Promise<void>;
}

const STORAGE_KEY = "@focus_timer_sessions";

const INITIAL_SESSIONS: SessionMap = {
  deep_focus: {
    durationMs: 45 * 60 * 1000,
    remainingMs: 45 * 60 * 1000,
    status: "idle",
    timeline: [],
    segmentStart: null,
  },

  quick_sprint: {
    durationMs: 15 * 60 * 1000,
    remainingMs: 15 * 60 * 1000,
    status: "idle",
    timeline: [],
    segmentStart: null,
  },

  pomodoro: {
    durationMs: 25 * 60 * 1000,
    remainingMs: 25 * 60 * 1000,
    status: "idle",
    timeline: [],
    segmentStart: null,
  },
};

export const useTimer = ({
  onComplete,
}: UseTimerOptions = {}) => {
  const [sessions, setSessions] =
    useState<SessionMap>(INITIAL_SESSIONS);

  const [completedSession, setCompletedSession] =
    useState<SessionType | null>(null);

  const intervalRef =
    useRef<NodeJS.Timeout | null>(null);

  const activeSessionRef =
    useRef<SessionType | null>(null);

  const loadedRef = useRef(false);

  const saveSessions = useCallback(
    async (value: SessionMap) => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(value)
        );
      } catch (err) {
        console.warn(
          "Failed to save timer state",
          err
        );
      }
    },
    []
  );

  const loadSessions = useCallback(async () => {
    try {
      const raw =
        await AsyncStorage.getItem(STORAGE_KEY);

      if (!raw) {
        loadedRef.current = true;
        return;
      }

      const parsed: SessionMap =
        JSON.parse(raw);

      setSessions(parsed);

      const running = (
        Object.keys(parsed) as SessionType[]
      ).find(
        (key) =>
          parsed[key].status === "running"
      );

      if (running) {
        activeSessionRef.current = running;
      }

      loadedRef.current = true;
    } catch (err) {
      console.warn(
        "Failed to restore timer state",
        err
      );
      loadedRef.current = true;
    }
  }, []);
  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const saveFocusSegment = useCallback(
    (session: SessionType) => {
      setSessions((prev) => {
        const current = prev[session];

        if (!current.segmentStart) {
          return prev;
        }

        const duration =
          Date.now() - current.segmentStart;

        return {
          ...prev,
          [session]: {
            ...current,
            timeline: [
              ...current.timeline,
              {
                type: "focus",
                durationMs: duration,
                startedAt: new Date(
                  current.segmentStart
                ).toISOString(),
              },
            ],
            segmentStart: null,
          },
        };
      });
    },
    []
  );

  const complete = useCallback(
    async (session: SessionType) => {
      clear();

      activeSessionRef.current = null;

      let payload: {
        type: SessionType;
        durationMs: number;
        timeline: TimelineEntry[];
      } | null = null;

      setSessions((prev) => {
        const current = prev[session];

        let timeline = current.timeline;

        if (current.segmentStart) {
          timeline = [
            ...timeline,
            {
              type: "focus",
              durationMs:
                Date.now() -
                current.segmentStart,
              startedAt: new Date(
                current.segmentStart
              ).toISOString(),
            },
          ];
        }

        payload = {
          type: session,
          durationMs: current.durationMs,
          timeline,
        };

        return {
          ...prev,
          [session]: {
            ...current,
            remainingMs: 0,
            status: "completed",
            timeline,
            segmentStart: null,
          },
        };
      });

      setCompletedSession(session);

      if (payload) {
        await onComplete?.(payload);
      }

      setSessions((prev) => ({
        ...prev,
        [session]: {
          ...INITIAL_SESSIONS[session],
        },
      }));
    },
    [clear, onComplete]
  );

  const pauseAll = useCallback(() => {
    clear();

    setSessions((prev) => {
      const next = { ...prev };

      (Object.keys(next) as SessionType[]).forEach(
        (key) => {
          if (next[key].status !== "running")
            return;

          let timeline = next[key].timeline;

          if (next[key].segmentStart) {
            timeline = [
              ...timeline,
              {
                type: "focus",
                durationMs:
                  Date.now() -
                  next[key].segmentStart,
                startedAt: new Date(
                  next[key].segmentStart!
                ).toISOString(),
              },
            ];
          }

          next[key] = {
            ...next[key],
            status: "paused",
            timeline,
            segmentStart: null,
          };
        }
      );

      return next;
    });

    activeSessionRef.current = null;
  }, [clear]);

  const start = useCallback(
    (session: SessionType) => {
      pauseAll();

      activeSessionRef.current = session;

      setSessions((prev) => ({
        ...prev,
        [session]: {
          ...prev[session],
          status: "running",
          segmentStart: Date.now(),
        },
      }));

      intervalRef.current = setInterval(() => {
        setSessions((prev) => {
          const current = prev[session];

          if (
            current.status !== "running"
          ) {
            return prev;
          }

          const remaining =
            current.remainingMs - 1000;

          if (remaining <= 0) {
            complete(session);

            return {
              ...prev,
              [session]: {
                ...current,
                remainingMs: 0,
              },
            };
          }

          return {
            ...prev,
            [session]: {
              ...current,
              remainingMs: remaining,
            },
          };
        });
      }, 1000);
    },
    [pauseAll, complete]
  );

  const pause = useCallback(
    (session: SessionType) => {
      clear();

      saveFocusSegment(session);

      setSessions((prev) => ({
        ...prev,
        [session]: {
          ...prev[session],
          status: "paused",
        },
      }));

      activeSessionRef.current = null;
    },
    [clear, saveFocusSegment]
  );

  const resume = useCallback(
    (session: SessionType) => {
      start(session);
    },
    [start]
  );

  const reset = useCallback(
    (session: SessionType) => {
      clear();

      activeSessionRef.current = null;

      setSessions((prev) => ({
        ...prev,
        [session]: {
          ...INITIAL_SESSIONS[session],
        },
      }));
    },
    [clear]
  );
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    if (!loadedRef.current) return;

    saveSessions(sessions);
  }, [sessions, saveSessions]);

  useEffect(() => {
    return () => {
      clear();
    };
  }, [clear]);

  const getProgress = useCallback(
    (session: SessionType) => {
      const current = sessions[session];

      return (
        (current.durationMs - current.remainingMs) /
        current.durationMs
      );
    },
    [sessions]
  );

  const clearCompletedSession = useCallback(() => {
    setCompletedSession(null);
  }, []);

  const current = useCallback(
    (session: SessionType) => {
      const data = sessions[session];

      return {
        ...data,

        isRunning: data.status === "running",

        isPaused: data.status === "paused",

        isCompleted:
          data.status === "completed",

        progress: getProgress(session),
      };
    },
    [sessions, getProgress]
  );

  return {
    sessions,

    current,

    completedSession,

    clearCompletedSession,

    start,

    pause,

    resume,

    reset,
  };
};