import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

import { useTimer, SessionType } from "../hooks/useTimer";
import { createSession } from "../api/api";

const SESSION_TYPES: {
  label: string;
  value: SessionType;
  duration: number;
}[] = [
  {
    label: "Deep Focus",
    value: "deep_focus",
    duration: 25 * 60 * 1000,
  },
  {
    label: "Quick Sprint",
    value: "quick_sprint",
    duration: 10 * 60 * 1000,
  },
  {
    label: "Pomodoro",
    value: "pomodoro",
    duration: 25 * 60 * 1000,
  },
];

const STUDENT_ID = "stu_01"; // Replace with actual logged in student

const Timer = () => {
  const router = useRouter();

  const [selected, setSelected] = useState(SESSION_TYPES[0]);

  const timer = useTimer({
    durationMs: selected.duration,
    sessionType: selected.value,
    onComplete: async (payload) => {
      try {
        await createSession(STUDENT_ID, payload);

        Alert.alert(
          "Session Complete",
          "Great job! 🎉",
          [
            {
              text: "Continue",
              onPress: () => router.back(),
            },
          ]
        );
      } catch {
        Alert.alert(
          "Error",
          "Couldn't save session."
        );
      }
    },
  });

  // Defensive: guard against undefined/NaN/negative values so we
  // never hand a non-string / NaN result to <Text>, and never let
  // a stray value get rendered outside a <Text> node.
  const formatTime = (ms: number) => {
    const safeMs = typeof ms === "number" && !Number.isNaN(ms) ? Math.max(ms, 0) : 0;

    const totalSeconds = Math.ceil(safeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  // Optional status label (e.g. "Ready" / "Running" / "Paused") —
  // only rendered when present, and always wrapped in <Text>.
  const statusLabel =
    typeof (timer as any).status === "string" && (timer as any).status.length > 0
      ? (timer as any).status
      : null;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Focus Timer</Text>

      <Text style={styles.subtitle}>Choose your session</Text>

      <View style={styles.types}>
        {SESSION_TYPES.map((type) => (
          <TouchableOpacity
            key={type.value}
            disabled={timer.isRunning}
            onPress={() => setSelected(type)}
            activeOpacity={0.8}
            style={[
              styles.typeButton,
              selected.value === type.value && styles.activeType,
            ]}
          >
            <Text
              style={[
                styles.typeText,
                selected.value === type.value && styles.activeTypeText,
              ]}
              numberOfLines={1}
            >
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.timerCircle}>
        <Text style={styles.timer}>{formatTime(timer.remainingMs)}</Text>
        {statusLabel && <Text style={styles.status}>{statusLabel}</Text>}
      </View>

      <View style={styles.controls}>
        {!timer.isRunning && !timer.isPaused && (
          <TouchableOpacity style={styles.primary} onPress={timer.start}>
            <Text style={styles.primaryText}>Start</Text>
          </TouchableOpacity>
        )}

        {timer.isRunning && (
          <TouchableOpacity style={styles.secondary} onPress={timer.pause}>
            <Text style={styles.secondaryText}>Pause</Text>
          </TouchableOpacity>
        )}

        {timer.isPaused && (
          <>
            <TouchableOpacity style={styles.primary} onPress={timer.resume}>
              <Text style={styles.primaryText}>Resume</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondary} onPress={timer.reset}>
              <Text style={styles.secondaryText}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Timer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 24,
    justifyContent: "space-between",
  },

  heading: {
    fontSize: 32,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 6,
    color: "#666",
    fontSize: 16,
  },

  types: {
    marginTop: 30,
    gap: 12,
  },

  typeButton: {
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DDD",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },

  activeType: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  typeText: {
    fontWeight: "600",
    color: "#222",
    textAlign: "center",
  },

  activeTypeText: {
    color: "#FFF",
  },

  timerCircle: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 10,
    borderColor: "#2563EB",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    // padding keeps long status text from touching the border
    padding: 12,
  },

  timer: {
    fontSize: 52,
    fontWeight: "700",
    textAlign: "center",
  },

  status: {
    marginTop: 6,
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },

  controls: {
    gap: 16,
  },

  primary: {
    backgroundColor: "#2563EB",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
  },

  primaryText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },

  secondary: {
    borderWidth: 1,
    borderColor: "#2563EB",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
  },

  secondaryText: {
    color: "#2563EB",
    fontSize: 18,
    fontWeight: "700",
  },
});