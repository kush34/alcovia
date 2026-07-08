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
import ConfettiCannon from "react-native-confetti-cannon";
import { useTimer, SessionType } from "../hooks/useTimer";
import { createSession } from "../api/timer.api";
import Ionicons from "@expo/vector-icons/build/Ionicons";

const SESSION_TYPES: {
  label: string;
  value: SessionType;
  duration: number;
}[] = [
    {
      label: "Deep Focus",
      value: "deep_focus",
      duration: 45 * 60 * 1000,
    },
    {
      label: "Quick Sprint",
      value: "quick_sprint",
      duration: 15 * 60 * 1000,
    },
    {
      label: "Pomodoro",
      value: "pomodoro",
      duration: 25 * 60 * 1000,
    },
  ];

const STUDENT_ID = "stu_01"; 
const Timer = () => {
  const router = useRouter();

  const [selected, setSelected] = useState(SESSION_TYPES[0]);

  const timer = useTimer({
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
        Alert.alert("Error", "Couldn't save session.");
      }
    },
  });
  const current = timer.current(selected.value);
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

  const progress =
    current.remainingMs /
    current.durationMs;

  const handleSelectSession = (session: typeof SESSION_TYPES[number]) => {
    if (selected.value === session.value) return;

    // Stop current session before switching
    timer.reset(selected.value);

    setSelected(session);
  };
  return (
    <View>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color="#1A1D26"
          />
        </TouchableOpacity>

        <View>
          <Text style={styles.title}>Focus Timer</Text>
          <Text style={styles.subtitle}>
            Pick a session and stay focused.
          </Text>
        </View>
      </View>
      <View style={styles.tabsContainer}>
        {SESSION_TYPES.map((session) => {
          const isActive = selected.value === session.value;

          return (
            <TouchableOpacity
              key={session.value}
              disabled={current.isRunning && selected.value !== session.value}
              onPress={() => handleSelectSession(session)}
              style={[
                styles.tab,
                isActive && styles.activeTab,
                current.isRunning &&
                !isActive &&
                styles.disabledTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  isActive && styles.activeTabText,
                ]}
              >
                {session.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.timerContainer}>
        <View style={styles.timerCircle}>
          <Text style={styles.timerText}>
            {formatTime(current.remainingMs)}
          </Text>
          <Text style={styles.timerLabel}>
            {selected.label}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={
            current.isRunning
              ? () => timer.pause(selected.value)
              : () => timer.start(selected.value)
          }
        >
          <Text style={styles.primaryButtonText}>
            {current.isRunning ? "Pause Session" : "Start Session"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => timer.reset(selected.value)}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryButtonText}>
            Reset
          </Text>
        </TouchableOpacity>
        {timer.completedSession && (
          <ConfettiCannon
            count={180}
            origin={{ x: -20, y: 0 }}
            fadeOut
            onAnimationEnd={() =>
              timer.clearCompletedSession()
            }
          />
        )}
      </View>
    </View>
  )
};

export default Timer;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 24,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    elevation: 2,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1A1D26",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#6B7280",
  },
  // Tabs
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 32,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
  },
  disabledTab: {
    opacity: 0.5,
  },
  activeTab: {
    backgroundColor: "#6C5CE7",
  },

  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6B7280",
  },

  activeTabText: {
    color: "#FFFFFF",
  },
  // Timer
  timerContainer: {
    alignItems: "center",
    marginTop: 12,
  },

  timerCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 10,
    borderColor: "#6C5CE7",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },

  timerText: {
    fontSize: 46,
    fontWeight: "800",
    color: "#1A1D26",
    fontVariant: ["tabular-nums"],
  },

  timerLabel: {
    marginTop: 8,
    fontSize: 14,
    color: "#6B7280",
  },

  primaryButton: {
    width: "70%",
    backgroundColor: "#6C5CE7",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",

    shadowColor: "#6C5CE7",
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 6,
  },

  primaryButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    marginTop: 16,
    paddingVertical: 12,
  },

  secondaryButtonText: {
    color: "#6B7280",
    fontSize: 15,
    fontWeight: "600",
  },
});